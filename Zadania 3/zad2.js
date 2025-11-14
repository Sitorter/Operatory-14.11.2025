class LoyaltyProgram {
    constructor(name) {
        this.name = name;
        this.totalSpent = 0;
        this.points = 0;
        this.pointsUsed = 0;
        this.history = [];
        this.level = "Brąz";
    }

    addPoints(amount, options = {}) {
        let basePoints = Math.floor(amount / 10);
        if (options.weekend) basePoints = basePoints * 1.5;
        if (options.vip) basePoints = basePoints * 2;
        if (options.specialPromo) basePoints = basePoints * 3;
        basePoints = Math.floor(basePoints);
        this.points += basePoints;
        this.totalSpent += amount;
        this.history.push({ type: "earn", points: basePoints, amount: amount });
        this.updateLevel();
    }

    spendPoints(desiredPoints) {
        let pointsToUse = Math.min(this.points, desiredPoints);
        this.points -= pointsToUse;
        this.pointsUsed += pointsToUse;
        let discount = (pointsToUse / 100) * 10;
        this.history.push({ type: "spend", points: pointsToUse, discount: discount });
        return discount;
    }

    expirePoints() {
        let expired = Math.floor(this.points * 0.5);
        this.points -= expired;
        this.history.push({ type: "expire", points: expired });
        this.updateLevel();
        return expired;
    }

    updateLevel() {
        if (this.points >= 5000) this.level = "Złoto";
        else if (this.points >= 1000) this.level = "Srebro";
        else this.level = "Brąz";
    }

    simulatePurchases(months = 12) {
        for (let m = 1; m <= months; m++) {
            let amount = Math.floor(Math.random() * 500) + 50;
            let options = {};
            if (Math.random() < 0.3) options.weekend = true;
            if (Math.random() < 0.2) options.vip = true;
            if (Math.random() < 0.1) options.specialPromo = true;
            this.addPoints(amount, options);
            if (m % 6 === 0) this.expirePoints();
            if (Math.random() < 0.3) this.spendPoints(200);
        }
    }

    generateReport() {
        let totalEarned = this.history.filter(h => h.type === "earn").reduce((acc, h) => acc + h.points, 0);
        let totalSpentPoints = this.history.filter(h => h.type === "spend").reduce((acc, h) => acc + h.points, 0);
        let totalExpired = this.history.filter(h => h.type === "expire").reduce((acc, h) => acc + h.points, 0);
        return {
            klient: this.name,
            poziom: this.level,
            aktualnePunkty: this.points,
            punktyUzyte: totalSpentPoints,
            punktyWygasle: totalExpired,
            punktyZdobyte: totalEarned,
            wydatkiCalkowite: this.totalSpent
        };
    }
}

let klient1 = new LoyaltyProgram("Jan Kowalski");
klient1.simulatePurchases(12);
console.log(klient1.generateReport());

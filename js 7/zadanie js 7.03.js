class UserStateManager {
    constructor(initialUser) {
        this.history = [JSON.parse(JSON.stringify(initialUser))];
        this.currentIndex = 0;
    }

    getUser() {
        return JSON.parse(JSON.stringify(this.history[this.currentIndex]));
    }

    updateUser(changes) {
        const current = this.getUser();
        const newState = { ...current, ...changes };
        this.history = this.history.slice(0, this.currentIndex + 1);

        this.history.push(JSON.parse(JSON.stringify(newState)));
        this.currentIndex++;
    }

    undo() {
        if (this.canUndo()) this.currentIndex--;
    }

    redo() {
        if (this.canRedo()) this.currentIndex++;
    }

    canUndo() {
        return this.currentIndex > 0;
    }

    canRedo() {
        return this.currentIndex < this.history.length - 1;
    }

    getHistory() {
        return this.history.map(state => JSON.parse(JSON.stringify(state)));
    }

    compareStates(index1, index2) {
        const state1 = this.history[index1];
        const state2 = this.history[index2];
        const diffs = {};

        for (let key in state1) {
            if (JSON.stringify(state1[key]) !== JSON.stringify(state2[key])) {
                diffs[key] = { old: state1[key], new: state2[key] };
            }
        }

        return diffs;
    }
}

const user = {
    id: 1,
    name: "Anna",
    email: "anna@example.com",
    preferences: { theme: "light", notifications: true }
};

const manager = new UserStateManager(user);

manager.updateUser({ name: "Anna Kowalska" });
manager.updateUser({ email: "anna.k@example.com" });
manager.updateUser({ preferences: { theme: "dark", notifications: true } });
manager.updateUser({ preferences: { theme: "dark", notifications: false } });
manager.updateUser({ name: "A. Kowalska" });

console.log("Aktualny stan:", manager.getUser());

manager.undo();
manager.undo();
console.log("Po cofaniu 2 razy:", manager.getUser());

manager.updateUser({ email: "anna.kowalska@example.com" });
console.log("Po nowej aktualizacji:", manager.getUser());

console.log("Historia stanów:", manager.getHistory());

console.log("Różnice między stanem 0 a aktualnym:", manager.compareStates(0, manager.currentIndex));

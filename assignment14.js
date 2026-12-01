"use strict";
//Task1 and Task5
class User {
    name;
    id;
    email;
    password;
    phone;
    age;
    noteBooks = [];
    constructor(id, name, email, password, phone, age) {
        if (age < 18 || age > 60) {
            throw new Error("Age must me between 18 and 60");
        }
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
    }
    /**
     * displayInfo
    */
    displayInfo() {
        const userInfo = {
            id: this.id,
            name: this.name,
            email: this.email,
            phoneNumber: this.phone,
            age: this.age
        };
        console.log(userInfo);
    }
    addNoteBook(noteBook) {
        this.noteBooks.push(noteBook);
    }
}
const user1 = new User(1, "Ahmed", "ahmed@gmail.com", "123456", "01012345678", 22);
user1.displayInfo();
//Task2
class Admin extends User {
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    manageNotes() {
        console.log("Admin is managing notes");
    }
}
const admin1 = new Admin(2, "Sara", "sara@gmail.com", "123456", "01098765432", 25);
admin1.displayInfo();
admin1.manageNotes();
//Task3 and 6
class Note {
    id;
    title;
    content;
    userId;
    constructor(id, title, content, userId) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }
    preview() {
        return this.content.substring(0, 30) + "...";
    }
}
const note1 = new Note(1, "My First Note", "Today I learned TypeScript and OOP concepts.", user1);
console.log(note1.preview());
//Task4
class NoteBook {
    notes = [];
    addNote(notes) {
        this.notes.push(notes);
    }
    removeNote(notesId) {
        this.notes = this.notes.filter(notes => notes.id !== notesId);
    }
}
const noteBook1 = new NoteBook();
noteBook1.addNote(note1);
console.log(noteBook1.notes);
noteBook1.removeNote(1);
console.log(noteBook1.notes);
//Task7
class Storagee {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }
    getAllItems() {
        return this.items;
    }
}
const noteStorage = new Storagee();
noteStorage.addItem(note1);
console.log(noteStorage.getAllItems());
const userStorage = new Storagee();
userStorage.addItem(user1);

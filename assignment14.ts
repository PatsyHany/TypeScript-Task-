//Task1 and Task5
class User {
    protected name: string;
    public id: number;
    protected email: string;
    private password: string;
    protected phone: string;
    private age: number;
    public noteBooks: NoteBook[] = [];

constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
)
{
    if(age < 18 || age > 60){
        throw new Error ("Age must me between 18 and 60");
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
public displayInfo():void {
    const userInfo = {
        id: this.id,
        name: this.name,
        email: this.email,
        phoneNumber: this.phone,
        age: this.age
    };
    console.log(userInfo);
    }

public addNoteBook(noteBook: NoteBook): void {
    this.noteBooks.push(noteBook);
    }
}

const user1 = new User(
    1,
    "Ahmed",
    "ahmed@gmail.com",
    "123456",
    "01012345678",
    22
);

user1.displayInfo();

//Task2
class Admin extends User {
    constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
    ){
        super(id,name,email,password,phone,age)
    }

    public manageNotes():void{
        console.log("Admin is managing notes");
    }
}

const admin1 = new Admin(
    2,
    "Sara",
    "sara@gmail.com",
    "123456",
    "01098765432",
    25
);

admin1.displayInfo();
admin1.manageNotes();

//Task3 and 6
class Note {
    public id: number;
    public title: string;
    public content: string;
    public userId: User;

    constructor(
        id: number,
        title: string,
        content: string,
        userId: User
    ) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }

    public preview():string{
        return this.content.substring(0,30) + "...";
    }
}

const note1 = new Note(
    1,
    "My First Note",
    "Today I learned TypeScript and OOP concepts.",
    user1
);

console.log(note1.preview());

//Task4
class NoteBook {
    public notes: Note[] = [];

    public addNote(notes:Note): void{
        this.notes.push(notes);
    }

    public removeNote(notesId : number):void{
        this.notes = this.notes.filter(
            notes => notes.id !== notesId
        );
    }
}

const noteBook1 = new NoteBook();
noteBook1.addNote(note1);
console.log(noteBook1.notes);
noteBook1.removeNote(1);
console.log(noteBook1.notes);

//Task7
class Storagee <T>{
    private items: T[]=[];

    public addItem(item: T):void{
        this.items.push(item);
    }

    public removeItem(item : T): void{
        const index = this.items.indexOf(item);

        if (index !== -1){
            this.items.splice(index,1);
        }
    }

    public getAllItems(): T[] {
        return this.items;
    }
}

const noteStorage = new Storagee<Note>();
noteStorage.addItem(note1);
console.log(noteStorage.getAllItems());

const userStorage = new Storagee<User>();
userStorage.addItem(user1);

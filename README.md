# Assignment 14 – TypeScript OOP

## Simple Notes Management System

### Project Overview
This project implements a Simple Notes Management System using TypeScript and Object-Oriented Programming (OOP) concepts.

The assignment demonstrates classes, access modifiers, inheritance, composition, aggregation, association, and generics.

---

## Part A – System Implementation (7 Marks)

### 1. Base Class – User (1 Mark)

Create a class called `User`.

**Attributes:**
- `id: number`
- `name: string`
- `email: string`
- `password: string`
- `phone: string`
- `age: number` (Must be between 18 and 60)

**Requirements:**
- Use appropriate access modifiers (`public`, `private`, `protected`).
- Implement a `displayInfo()` method to display the user's information.
- Validate the user's age to ensure it is between 18 and 60.

### 2. Inheritance – AdminUser (1 Mark)

Create a class called `Admin` that extends the `User` class.

**Requirements:**
- Apply the concept of inheritance.
- Implement a method that allows the admin to manage notes.

### 3. Class – Note (1 Mark)

Create a class called `Note`.

**Attributes:**
- `id: number`
- `tittle: string`
- `content: string`
- `userId: User` (Reference to User)

**Requirements:**
- Implement a `preview()` method that returns a short preview of the note content.

### 4. Composition – NoteBook and Notes (1 Mark)

Create a class called `NoteBook`.

**Requirements:**
- The NoteBook class should contain a collection of `Note` objects.
- Implement the following methods:
  - `addNote()`
  - `removeNote()`
- Establish a Composition relationship between `NoteBook` and `Note`.

### 5. Aggregation – User and NoteBook (1 Mark)

Create a relationship between `User` and `NoteBook`.

**Requirements:**
- A user can own multiple notebooks.
- Establish an Aggregation relationship between `User` and `NoteBook`.

### 6. Association – Note and User (1 Mark)

Create a relationship between `User` and `Note`.

**Requirements:**
- Each note must have an author (the user who created it).
- Establish an Association relationship between `User` and `Note`.

### 7. Generics – DataStorage (1 Mark)

Create a Generic Class called `Storage<T>`.

**Requirements:**

The class should be able to store different types of data.

**Required Methods:**
1. `addItem()`
2. `removeItem()`
3. `getAllItems()`

---

## Part B – UML Class Diagram (3 Marks)

### 1. Draw the Class Diagram (2 Marks)

The UML Class Diagram should include:

- All classes.
- Attributes.
- Methods.
- Relationships between classes.

### 2. Identify Relationships (1 Mark)

The diagram must clearly identify the following relationships:

| Relationship | Classes | Description |
|---|---|---|
| Inheritance | Admin → User | Admin inherits from User. |
| Composition | NoteBook → Note | NoteBook contains Notes. |
| Aggregation | User → NoteBook | A user can own multiple notebooks. |
| Association | User ↔ Note | Each note has an author. |

---

## UML Class Diagram

```mermaid
classDiagram

class User {
    +number id
    #string name
    #string email
    -string password
    #string phone
    -number age
    +NoteBook[] noteBooks
    +displayInfo() void
    +addNoteBook(noteBook) void
}

class Admin {
    +manageNotes() void
}

class Note {
    +number id
    +string tittle
    +string content
    +User userId
    +preview() string
}

class NoteBook {
    -Note[] notes
    +addNote(note) void
    +removeNote(note) void
}

class Storage~T~ {
    -T[] items
    +addItem(item) void
    +removeItem(item) void
    +getAllItems() T[]
}

User <|-- Admin : Inheritance
User o-- "0..*" NoteBook : Aggregation
NoteBook *-- "0..*" Note : Composition
User "1" -- "0..*" Note : Association
```

---

## OOP Concepts Covered

- **Encapsulation:** Using access modifiers to control access to class properties and methods.
- **Inheritance:** Reusing User properties and methods in the Admin class.
- **Composition:** Establishing a strong ownership relationship between NoteBook and Note.
- **Aggregation:** Allowing a User to own multiple independent NoteBooks.
- **Association:** Connecting each Note to its author (User).
- **Generics:** Creating reusable classes that support different data types.

---

## Technologies Used

- TypeScript
- Object-Oriented Programming (OOP)
- Git & GitHub

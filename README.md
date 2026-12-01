Assignment14
TypeScriptOOPAssignment–ClassDiagram
Part A-System:SimpleNotesManagementSystem(7Marks)
1.
BaseClass–User(1Mark)
Create a class called User.
Theclass should contain the following properties:
• Id(number)
• name(String)
• email(String)
• Password(String)
• Phone(String)

• age(Number)(Mustbe between18and60)
Requirements:
Useappropriate access modifiers(public,private, protected).

2.
Createamethodcalled displayInfo()that printsthe user'sinformation.
Inheritance– AdminUser(1Mark)
Create a class called Admin that extends the User class.
Requirements:


3.
TheAdminclassshould include a method that allows the admin tomanagenotes.
Apply theconceptof inheritance.
Class- Note(1 Mark)
Create a class called Note
• Id(number)
• tittle(String)
• content(String)
• userId(referencetoUser)
Requirements:

4.
Createamethodcalledpreview()that returnsa shortpreviewof the notecontent.
Composition–NoteBookandNotes(1Mark)
Create a class called NoteBook
Requirements:



TheNoteBookclass should containa collection of Notes objects.
Implementmethodssuch as:addNote() , removeNote()
Therelationship betweenNotebookandNotemust representComposition.
1
Assignment14
5.
Aggregation–UserandNotebook(1Mark)

Create a relationship between:
User

NoteBook
Requirements:


6.

Auser canownmultiplenotebooks.
This relationship should represent Aggregation.
Association– Note andUser(1Mark)
Create a relationship between:
User

Note
Requirements:


7.

EachNotemusthave anauthor(the userwho createdit).
This relationship should represent Association.
Generics– DataStorage(1Mark)
Create a Generic Class called :
Storage
Requirements:

Theclass should be able tostore any type of data.
Exampleoperationsmayinclude:
1. addItem()
2. removeItem().
3. getAllItems().
Part B-UMLDigram(3Markes)
1.
DrawtheClassDiagram(2Mark)
DrawaUMLClassDiagramthatincludes :
• Allclasses
• Attributes
• Methods
• Relationshipsbetweenclasses
2
Assignment14
2.
Identify Relationships (1 Mark)
Clearly identify the following relationships in your diagram:
• Inheritance.
• Composition.
• Aggregation.
• Association.
3

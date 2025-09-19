//Qs. You are creating a website for your college.
//Create a clss user with 2 properties, name & email.
//It also has a method called viewData() that allows user to view website data.
let DATA = "Information";

class user {
constructor(name, email){
    this.name = name;
    this.email = email;
}
    viewData() {
        console.log("Data is: ", DATA);
    }
}
let student1 = new user("ibrahim", "hiv@email.com");
let student2 = new user("Sabbir", 'para@email.com');


//Qs. Create a new class called Admin which inherits from User. Add a new method called editData to Admin that allows to edit website data.

class admin extends user{
    constructor(name, email){
        super(name, email);
    }
    editData() {
        DATA = "Some new Data";
    }
}

let admin1 = new admin("admin", 'admin@admin.com')
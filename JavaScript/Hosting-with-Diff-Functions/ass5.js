    // ASSIGNMENT # 01    "Regular function into Arrow Function"
    const addNumbers = (a , b) => a + b;
    document.write(addNumbers(10, 5));
    document.write("<br>");

    // ASSIGNMENT # 02    "Arrow Function with Implicit Return"
    // function greet(name){
    //     return "Welcome " + name + "!";
    // }
    // document.write(greet("Anusha_Afzal"));

    // document.write("<br>");
    const great = name => " " + name + "!";
    document.write(great("Afzal Daughter"));
    document.write("<br>");

    // ASSIGNMENT # 03     "Simple Callback Function"
    function greet (name){
        return name + "!";
    }

    function processUserInput(callback){
        var name = "Sir Osama's Student";
        return callback(name);
    }
    document.write(processUserInput(greet));
    document.write("<br>");

    // ASSIGNMENT # 04    "Callback Function with Array Methods (Map)"
    const numbers = [1, 2, 3, 4, 5];













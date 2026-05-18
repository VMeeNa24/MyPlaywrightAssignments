function launchBrowser(browserName){
if(browserName === "Chrome" ){
    console.log("My browser is chrome")
}
else{
    console.log("Incorrect Browser")
}
}
launchBrowser("Chrome")

function runTests(testType){
switch(testType){
    case "smoke":
        console.log("This is smoke testing")
    break;
    case "sanity":
        console.log("This is sanity testing")
    break;
    case "regression":
        console.log("This is regression testing")
    break;
default:
    console.log("This is smoke testing")
}
}
runTests("regression")
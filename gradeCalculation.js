let inputS
function studentScore(inputS){
    //A grade 100-80
    switch(true){
        case true === (inputS >= 80):
            console.log("You got grade A")
        break
    //B grade 80-60
        case true === (inputS >= 60):
            console.log("You got grade B")
        break
    //C grade 60-40
        case true === (inputS >= 40):
            console.log("You got grade B")
        break
    //F grade 40-0
    default:
        console.log("You failed the test")
}}
studentScore(50)
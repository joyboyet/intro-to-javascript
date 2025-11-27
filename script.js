 // alert("welcome to introduction to javascript")


        // console.log("welcome to introduction to javascript")


        // prompt("what is your name")
        

        // var firstName = prompt("what is your firstname")
        // var lastName = prompt("what is your lastname")
        // var fullName = firstName + " " + lastName
        // // alert(firstname + " " + lastname)

        // var num_1 = Number(prompt("what is your firstnumber"))
        // var num_2 = Number(prompt("what is your second number"))
        // var multiplication = num_1 + num_2
        // var message = "hello "+fullName+" your multiplication result is "+multiplication
        // // alert(multiplication)
        // alert(message)
        function sub(){
            // instructions
            // alert("welcome to subtration")
        
        // DOM - Document Object Module
        var num1 = Number(document.getElementById("num1").value )
        var num2 = Number(document.getElementById("num2").value)
        // console.log(num1, num2)
        var subtract = num1 - num2
        document.getElementById("result").innerText = subtract
        // alert(subtract)
        } 
      function clearInput() {
            document.getElementById("numb").value = "";

        }
        function one(values) {
            let numb = document.getElementById("numb");
            numb.value += values;
        }

        function submit() {
            let numb = document.getElementById("numb").value;
            let result = eval(numb);
            document.getElementById("result").innerHTML = result;
        }

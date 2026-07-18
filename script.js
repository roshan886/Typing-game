
        let WordEl = document.querySelector("#WordEl");
        let inputEL = document.querySelector("#inputEl");
        let Score = document.querySelector("#score");
        let btn=document.querySelector("button");
        let score = 0;


        let words = [
            "apple",
            "mango",
            "banana",
            "orange",
            "coding",
            "Roshan",
            "Delhi",
            "documents",
            "Elephant",
            "box",
            "Elements",
            "Road",
            "Cramps"
        ];

        function showItem() {
            let random = Math.floor(Math.random() * words.length);
            let randWord = words[random];
            WordEl.textContent = randWord;
            console.log(WordEl.textContent);
        }
        showItem();
        inputEL.addEventListener("input", () => {
            if (WordEl.textContent === inputEL.value) {
                score = score + 1;
                inputEL.value = "";

                Score.textContent = score;
                showItem();
            }

        });

        btn.addEventListener("click",() => { 
            Score.textContent=0;
            showItem();
         });
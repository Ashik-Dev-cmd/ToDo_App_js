let input= document.querySelector(".add");
let but= document.querySelector(".clk");
let ld= document.querySelector(".listDisplay");

function added()
{
    
        let val = input.value.trim();

        if(val=="")
        {
            alert("Please Insert the task")
        }
        else
        {
            let li= document.createElement("li");
            li.innerHTML=val;
            ld.appendChild(li);
            input.value="";
            
        let combtn= document.createElement("button");
        combtn.textContent= "Done";
        ld.appendChild(combtn);
        
        combtn.addEventListener("click",()=>
        li.classList.add("completed")
        )
    
        let dltbtn=document.createElement("button");
        dltbtn.textContent="Delete";
        dltbtn.addEventListener("click",()=>
            {
                li.remove();
                dltbtn.remove();
                combtn.remove();

            }
        )
        ld.appendChild(dltbtn);


        }

}
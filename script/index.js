let currentTab = "all";

const allContainer = document.getElementById("all-container");
const interviewContainer = document.getElementById("interview-container");
const rejectedContainer = document.getElementById("rejected-container");
const emptyState = document.getElementById("empty-state");
const availableStat = document.getElementById("available");

console.log(allContainer,interviewContainer,rejectedContainer);

function switchTab(tab){
    console.log(tab);
    const tabs = ["all", "interview", "rejected"];
    currentTab = tab;

    for(const t of tabs){
        const tabName = document.getElementById("tab-"+t);
        if(t === tab)
        {
            tabName.classList.add("btn-neutral");
            tabName.classList.remove("bg-white");
        }
        else
        {
            tabName.classList.remove("btn-neutral");
            tabName.classList.add("bg-white");
        }
    }

    const pages = [allContainer, interviewContainer, rejectedContainer];

    for(const section of pages)
    {
        section.classList.add("hidden");
    }
    emptyState.classList.add("hidden"); 

    if(tab === "all")
    {
        allContainer.classList.remove("hidden");
        if(allContainer.children.length < 1)
        {
            emptyState.classList.remove("hidden");
        }
    }
    else if(tab === "interview")
    {
        interviewContainer.classList.remove("hidden");
        if(interviewContainer.children.length < 1)
        {
            emptyState.classList.remove("hidden");
        }
    }
    else
    {
        rejectedContainer.classList.remove("hidden");
        if(rejectedContainer.children.length < 1)
        {
            emptyState.classList.remove("hidden");
        }
    }
    updateStat();
}

// stat update
const totalStat = document.getElementById("stat-total");
const interviewStat = document.getElementById("stat-interview");
const rejectStat = document.getElementById("stat-reject");

totalStat.innerText = allContainer.children.length - 1;

switchTab(currentTab);

document.getElementById("jobs-container").addEventListener("click", function(event){
    const clickedElement = event.target;
    // console.log(clickedElement.parentNode.parentNode);
    const card = clickedElement.closest(".job-card");
    console.log(card);

    const parent = card.parentNode;

    const status = card.querySelector(".job-status");

    if(clickedElement.classList.contains("interview"))
    {
        status.innerText = "INTERVIEWED";
        interviewContainer.appendChild(card);
    }
    if(clickedElement.classList.contains("rejected"))
    {
        status.innerText = "REJECTED";
        rejectedContainer.appendChild(card);
    }
    if(clickedElement.classList.contains("delete"))
    {
        parent.removeChild(card);
    }
    updateStat();
})

function updateStat(){
    // totalStat.innerText = allContainer.children.length-1;
    // interviewStat.innerText = interviewContainer.children.length;
    // rejectStat.innerText = rejectedContainer.children.length;

    const counts = {
        all : allContainer.children.length,
        interview : interviewContainer.children.length,
        rejected : rejectedContainer.children.length,
    };
    totalStat.innerText = counts.all;
    interviewStat.innerText = counts.interview;
    rejectStat.innerText = counts.rejected; 

    availableStat.innerText = counts[currentTab] + " jobs";
    
    if(counts[currentTab] < 1)
    {
        emptyState.classList.remove("hidden");
    }
    else
    {
        emptyState.classList.add("hidden");
    }
}

updateStat();
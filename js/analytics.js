import myUrl  from "./myUrl.js";

const analytics= document.createElement("div")
const analyticsHeader = document.createElement("h3")
analytics.className = "analytics"
analyticsHeader.innerHTML = "analytics"
analyticsHeader.className = "analytics-header"
analyticsHeader.style.marginTop = "10rem"


const userId = localStorage.getItem("workoutUserId")
const populateAnalytics = async (userId) => {
    const response = await fetch(`${myUrl}/performance`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    });

    const data = await response.json();
    const userData = data.filter((entry) => entry.userId === userId);
    const exResponse = await fetch(`${myUrl}/exercise`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
    const exData = await exResponse.json()
    
    console.log(userData)
    const getExDets = userData.map((exDets) => {
        const {exerciseDets} = exData
        exData.map((data) => {

        })
  return exDets.exerciseDets
    })
    console.log(getExDets)


 
const config = {
    type: "bar",
    data: {labels: userData.map((item) => item.date.substring(0, 10)), 
        datasets: [
            {label: "completion (%)", data: userData.map((item) => item.mark),
            barThickness: 20,
            backgroundColor: ["dodgerblue"],
            borderColor: ["darkblue"],
            borderWidth: 1,
            // marginBarLength: 4
        },
        // {label: "caloreis burned", data: [2,4,5,6,7,12,10, 5,9, 30,20, 40, 25],
        //     barThickness: 15,
        //     backgroundColor: ["darkgreen"],
        //     borderColor: ["yellow"],
        //     borderWidth: 1

        // }

    ],
}
}

const calorieChart = new Chart(theCanvas, config)
}


populateAnalytics(userId)


console.log(userId)
const analyticsPage = () => {
    // calorieChart.destroy()
    analytics.append(analyticsWindow)
        return analytics
}
export {analyticsPage, populateAnalytics}
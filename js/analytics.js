import myUrl  from "./myUrl.js";

const analytics= document.createElement("div")
const analyticsHeader = document.createElement("h3")
analytics.className = "analytics"
analyticsHeader.innerHTML = "analytics"
analyticsHeader.className = "analytics-header"
analyticsHeader.style.marginTop = "10rem"



const yValue = document.createElement("p")
const yValue2 = document.createElement("p")
const yValue3 = document.createElement("p")
yValue.className = "bar-dets"
yValue.innerHTML = "01"
yValue2.className = "bar-dets"
yValue2.innerHTML = "02"
yValue3.className = "bar-dets"
yValue3.innerHTML = "03"
const analyticsWindow = document.createElement("div")
const theCanvas = document.createElement("canvas")
theCanvas.className = "the-canvas"

analyticsWindow.className = "analytics-window"

analyticsWindow.append(theCanvas)
theCanvas.style.minWidth = "90vw"
// theCanvas.style.backgroundColor = 'red'


const barDets = document.createElement("div")

barDets.className = "bar-dets"

const bar1 = document.createElement("p")
const barDate = document.createElement("p")
barDate.className = "bar-date"

barDate.innerHTML = "2026-10-28"

barDets.append(bar1, barDate)

bar1.className = "bar-one"


const xAxis = document.createElement("div")
xAxis.append(barDets)
const yAxis = document.createElement("div")




yAxis.append(yValue, yValue2, yValue3)

yAxis.className = "y-axis"
xAxis.className = "x-axis"

// analyticsWindow.append(xAxis, yAxis)




const userId = localStorage.getItem("workoutUserId")
const populateAnalytics = async () => {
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
//     const getExDets = userData.map((exDets) => {
//    return  exData.map((ex) => {
//         const exObj = exDets.exerciseDets.find((exName) => exName == ex.name)
//         console.log(exObj)
//         exDets.exerciseDets = exObj
//     })
//     //   return  exDets
//     })
//     console.log(getExDets)


 
const config = {
    type: "bar",
    data: {labels: userData.map((item) => item.date.substring(0, 10)), 
        datasets: [
            {label: "completion (%)", data: userData.map((item) => item.mark),
            barThickness: 20,
            backgroundColor: ["dodgerblue"],
            borderColor: ["darkblue"],
            borderWidth: 1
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

    console.log(userData)
}

populateAnalytics()



console.log(userId)
const analyticsPage = () => {
    analytics.append(analyticsWindow)
        return analytics
}
export {analyticsPage}
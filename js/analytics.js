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
    console.log(exData)

const config = {
    type: "bar",
    data: {labels: ["2026-07-29", "2026-08-12", "2026-09-02", "2026-07-29", "2026-08-12", "2026-09-02"], 
        datasets: [{label: "Calories burned", data: [3.5, 2.6, 7.0, 23.5, 2.6, 7.0]}],
        width:[ "50px"],
        backgroundColor:[ "red"]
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
import myUrl  from "./myUrl.js";

const analytics= document.createElement("div")
const analyticsHeader = document.createElement("h3")
analytics.className = "analytics"
const anaNote = document.createElement("p")
analyticsHeader.innerHTML = "analytics (under construction)"
analyticsHeader.className = "analytics-header"

const xAxis = document.createElement("div")
const yAxis = document.createElement("div")


const userId = localStorage.getItem("workoutUserId")

console.log(userId)
const analyticsPage = () => {
    analytics.append(analyticsHeader, anaNote, yAxis, xAxis)
        return analytics
}
export {analyticsPage}
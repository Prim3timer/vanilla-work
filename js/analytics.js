import myUrl  from "./myUrl.js";

const analytics= document.createElement("div")
const analyticsHeader = document.createElement("h3")
analytics.className = "analytics"
analyticsHeader.innerHTML = "analytics"
analyticsHeader.className = "analytics-header"
analyticsHeader.style.marginTop = "10rem"


const analyticsWindow = document.createElement("div")
const theCanvas = document.createElement("canvas")
theCanvas.className = "the-canvas"

analyticsWindow.className = "analytics-window"

analyticsWindow.append(theCanvas)
theCanvas.style.minWidth = "90vw"

const barDets = document.createElement("div")

barDets.className = "bar-dets"

const bar1 = document.createElement("p")
const barDate = document.createElement("p")
barDate.className = "bar-date"
    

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
    const getCalTotals = userData.map((exDets) => {
        const {exerciseDets, exerciseTimings, oneExercise} = exDets
        // console.log(exDets)
       const objing =  exData.filter((data) => {
            const newObj = exerciseDets.find((exName) => exName == data.name)
            return newObj
        })
        const targetStike = objing.map((obj) => {
            const calCal = (obj.calories * exerciseTimings[1].exercisesDuration * exerciseTimings[3].numberOfRounds) / 60
            
            return {...obj, calories: calCal}
        })
        let totalCals = targetStike.reduce((a, b) => {return a + b.calories}, 0)
        if (oneExercise % exerciseDets.length > 0){
            const remainder = oneExercise % exerciseDets.length
            exerciseDets.length = remainder
            const extraObj = exData.filter((data) => {
            const newObj = exerciseDets.find((exName) => exName == data.name)
            return newObj
        })
        const extraStike = extraObj.map((item) => {
            const extraCal = (item.calories * exerciseTimings[1].exercisesDuration) / 60
            return {...item, calories: extraCal}
        })

        const moreCals = extraStike.reduce((a, b) => {return a + b.calories}, 0)
        totalCals += moreCals 
        console.log(moreCals)
            
        }

  return parseFloat(totalCals).toFixed(2)
    })

    console.log(getCalTotals)

const completions = userData.map((item) => item.mark)
 
const config = {
    type: "bar",
    data: {labels: userData.map((item) => item.date.substring(0, 10)), 
        datasets: [
            {label: "completion (%)", data: completions,
            barThickness: 20,
            backgroundColor: ["navy"],
            borderColor: ["darkblue"],
            borderWidth: 1,
            // marginBarLength: 4
        },
        {label: "caloreis", data: getCalTotals,
            barThickness: 15,
            backgroundColor: ["darkgreen"],
            borderColor: ["yellow"],
            borderWidth: 1

        }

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
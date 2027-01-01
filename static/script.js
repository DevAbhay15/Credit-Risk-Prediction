
const loanForm = document.getElementById("loanForm");
const resultDiv = document.getElementById("result");

const historyBody = document.getElementById("historyBody");
const clearHistoryBtn = document.getElementById("clearHistory");


// LOAD PREDICTION HISTORY + DASHBOARD
function loadHistory() {

    const history = JSON.parse(
        localStorage.getItem("predictionHistory") || "[]"
    );

    historyBody.innerHTML = "";

    // DISPLAY HISTORY TABLE
    history.forEach(item => {

        const row = document.createElement("tr");

        const values = [
            item.age,
            item.loanAmount,
            item.probability + "%",
            item.risk
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            cell.textContent = value;

            if (index === 3) {

                cell.style.color =
                    item.risk === "High Risk" ? "#dc2626" : "#16a34a";

                cell.style.fontWeight = "bold";

            }

            row.appendChild(cell);

        });

        historyBody.appendChild(row);

    });


    // UPDATE DASHBOARD STATS

    document.getElementById("totalPredictions").textContent =
        history.length;

    document.getElementById("lowRiskCount").textContent =
        history.filter(item => item.risk === "Low Risk").length;

    document.getElementById("highRiskCount").textContent =
        history.filter(item => item.risk === "High Risk").length;

}


// SAVE PREDICTION HISTORY
function saveHistory(data, result) {

    const history = JSON.parse(
        localStorage.getItem("predictionHistory") || "[]"
    );

    history.unshift({

        age: data.person_age,

        loanAmount: data.loan_amnt,

        probability: (
            result.default_probability * 100
        ).toFixed(2),

        risk: result.Result

    });

    localStorage.setItem(
        "predictionHistory",
        JSON.stringify(history)
    );

    loadHistory();

}


// CLEAR HISTORY
clearHistoryBtn.addEventListener("click", function () {

    const confirmClear = confirm(
        "Are you sure you want to clear prediction history?"
    );

    if (confirmClear) {

        localStorage.removeItem("predictionHistory");

        loadHistory();

    }

});


// LOAD HISTORY WHEN WEBSITE OPENS
loadHistory();


// PREDICTION FORM
loanForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const data = {

        person_age: Number(
            document.getElementById("person_age").value
        ),

        person_income: Number(
            document.getElementById("person_income").value
        ),

        person_home_ownership:
            document.getElementById("person_home_ownership").value,

        person_emp_length: Number(
            document.getElementById("person_emp_length").value
        ),

        loan_intent:
            document.getElementById("loan_intent").value,

        loan_grade:
            document.getElementById("loan_grade").value,

        loan_amnt: Number(
            document.getElementById("loan_amnt").value
        ),

        loan_int_rate: Number(
            document.getElementById("loan_int_rate").value
        ),

        loan_percent_income: Number(
            document.getElementById("loan_percent_income").value
        ),

        cb_person_default_on_file:
            document.getElementById("cb_person_default_on_file").value,

        cb_person_cred_hist_length: Number(
            document.getElementById("cb_person_cred_hist_length").value
        )

    };


    resultDiv.innerHTML = "<h2>Analyzing Credit Risk...</h2>";


    try {

        const response = await fetch("/predict", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        });


        const result = await response.json();


        if (!response.ok) {

            throw new Error(
                JSON.stringify(result)
            );

        }


        const probability = (
            result.default_probability * 100
        ).toFixed(2);


        const risk = result.Result;


        // RISK COLORS

        const isHighRisk = risk === "High Risk";

        const riskColor = isHighRisk
            ? "#dc2626"
            : "#16a34a";

        const riskBackground = isHighRisk
            ? "#fee2e2"
            : "#dcfce7";


        // SAVE PREDICTION
        saveHistory(data, result);


        // DISPLAY RESULT

        resultDiv.innerHTML = `

            <div style="
                background: ${riskBackground};
                border-left: 6px solid ${riskColor};
                padding: 25px;
                border-radius: 12px;
                text-align: center;
            ">

                <h2 style="color: #1e293b;">
                    Prediction Result
                </h2>

                <h1 style="
                    color: ${riskColor};
                    font-size: 30px;
                    margin: 15px 0;
                ">
                    ${risk}
                </h1>

                <p>Default Probability</p>

                <h2 style="color: ${riskColor};">
                    ${probability}%
                </h2>


                <div style="
                    background: #e2e8f0;
                    height: 14px;
                    border-radius: 20px;
                    overflow: hidden;
                    margin: 15px 0;
                ">

                    <div style="
                        width: ${probability}%;
                        height: 100%;
                        background: ${riskColor};
                        border-radius: 20px;
                    "></div>

                </div>


                <p>
                    <strong>Threshold:</strong>
                    ${result.threshold}
                </p>


                <p style="
                    margin-top: 12px;
                    color: #475569;
                    font-size: 13px;
                ">
                    AI-based educational prediction.
                    Not a real loan approval decision.
                </p>

            </div>

        `;


    } catch (error) {

        resultDiv.innerHTML = `

            <p style="
                color: red;
                padding: 15px;
            ">
                Error: ${error.message}
            </p>

        `;

    }

});

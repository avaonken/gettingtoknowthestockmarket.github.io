// ---------- Virtual Portfolio JS ----------
let cash = 10000;
let portfolio = {};
let shorts = {};

function updatePortfolioTable() {
  const tbody = document.querySelector("#portfolioTable tbody");
  tbody.innerHTML = "";
  for (const stock in portfolio) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${stock}</td><td>$${portfolio[stock].price}</td><td>${portfolio[stock].qty}</td>`;
    tbody.appendChild(tr);
  }

  const shortTbody = document.querySelector("#shortTable tbody");
  shortTbody.innerHTML = "";
  for (const stock in shorts) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${stock}</td><td>$${shorts[stock].price}</td><td>${shorts[stock].qty}</td>`;
    shortTbody.appendChild(tr);
  }

  document.getElementById("cash").textContent = cash.toFixed(2);
}

function buyStock() {
  const name = document.getElementById("stockName").value.toUpperCase();
  const price = parseFloat(document.getElementById("stockPrice").value);
  const qty = parseInt(document.getElementById("stockQty").value);
  if (!name || isNaN(price) || isNaN(qty) || qty <= 0) {
    alert("Enter valid stock info.");
    return;
  }

  const totalCost = price * qty;
  if (totalCost > cash) {
    alert("Not enough cash!");
    return;
  }

  cash -= totalCost;
  if (portfolio[name]) {
    portfolio[name].qty += qty;
    portfolio[name].price = price;
  } else {
    portfolio[name] = { price, qty };
  }
  updatePortfolioTable();
}

function sellStock() {
  const name = document.getElementById("stockName").value.toUpperCase();
  const price = parseFloat(document.getElementById("stockPrice").value);
  const qty = parseInt(document.getElementById("stockQty").value);
  if (!name || isNaN(price) || isNaN(qty) || qty <= 0) {
    alert("Enter valid stock info.");
    return;
  }

  if (!portfolio[name] || portfolio[name].qty < qty) {
    alert("Not enough stock to sell!");
    return;
  }

  cash += price * qty;
  portfolio[name].qty -= qty;
  if (portfolio[name].qty === 0) delete portfolio[name];

  updatePortfolioTable();
}

function shortStock() {
  const name = document.getElementById("stockName").value.toUpperCase();
  const price = parseFloat(document.getElementById("stockPrice").value);
  const qty = parseInt(document.getElementById("stockQty").value);
  if (!name || isNaN(price) || isNaN(qty) || qty <= 0) {
    alert("Enter valid stock info.");
    return;
  }

  cash += price * qty;
  if (shorts[name]) {
    shorts[name].qty += qty;
    shorts[name].price = price;
  } else {
    shorts[name] = { price, qty };
  }
  updatePortfolioTable();
}

function coverShort() {
  const name = document.getElementById("stockName").value.toUpperCase();
  const price = parseFloat(document.getElementById("stockPrice").value);
  const qty = parseInt(document.getElementById("stockQty").value);
  if (!name || isNaN(price) || isNaN(qty) || qty <= 0) {
    alert("Enter valid stock info.");
    return;
  }

  if (!shorts[name] || shorts[name].qty < qty) {
    alert("Not enough short position to cover!");
    return;
  }

  const shortProfit = (shorts[name].price - price) * qty;
  cash += shortProfit;
  shorts[name].qty -= qty;
  if (shorts[name].qty === 0) delete shorts[name];

  updatePortfolioTable();
}

updatePortfolioTable();

// ---------- Interactive Quiz JS ----------
const quizData = [
  {
    q: "What does owning a stock represent?",
    options: [
      "A loan to a company",
      "Partial ownership in a company",
      "A government bond",
      "A trading fee"
    ],
    answer: 1,
    explanation: "Partial ownership in a company is correct."
  },
  {
    q: "What is a dividend?",
    options: [
      "A stock split",
      "Company profit paid to shareholders",
      "A trading fee",
      "A market crash"
    ],
    answer: 1,
    explanation: "A dividend is company profit paid to shareholders."
  },
  {
    q: "What does it mean to “go long” on a stock?",
    options: [
      "Sell shares quickly",
      "Buy expecting the price to rise",
      "Borrow shares",
      "Avoid investing"
    ],
    answer: 1,
    explanation: "Going long means buying expecting the price to rise."
  },
  {
    q: "What does shorting a stock mean?",
    options: [
      "Buying low",
      "Selling borrowed shares expecting the price to fall",
      "Holding forever",
      "Receiving dividends"
    ],
    answer: 1,
    explanation:
      "Shorting means selling borrowed shares expecting price to fall."
  },
  {
    q: "What is a stock exchange?",
    options: [
      "A bank",
      "A marketplace where stocks are traded",
      "A government office",
      "A dividend payment"
    ],
    answer: 1,
    explanation: "A stock exchange is a marketplace where stocks are traded."
  },
  {
    q: "What is volatility?",
    options: [
      "Price stability",
      "How much a stock’s price moves",
      "Dividend size",
      "CEO salary"
    ],
    answer: 1,
    explanation: "Volatility measures how much a stock’s price moves."
  },
  {
    q: "What is diversification?",
    options: [
      "Buying only one stock",
      "Spreading investments across different assets",
      "Selling all investments",
      "Shorting every stock"
    ],
    answer: 1,
    explanation: "Diversification spreads investments to reduce risk."
  },
  {
    q: "What is a bull market?",
    options: [
      "Prices rising over time",
      "Prices falling rapidly",
      "No market movement",
      "A company going public"
    ],
    answer: 0,
    explanation: "A bull market means prices are rising over time."
  },
  {
    q: "What is a bear market?",
    options: [
      "Strong economic growth",
      "Falling stock prices",
      "A dividend increase",
      "A stock split"
    ],
    answer: 1,
    explanation: "A bear market is when stock prices are falling."
  },
  {
    q: "What is market capitalization?",
    options: [
      "The total value of a company’s outstanding shares",
      "Company profit",
      "CEO salary",
      "Dividend payment"
    ],
    answer: 0,
    explanation:
      "Market capitalization is the total value of a company’s outstanding shares."
  },
  {
    q: "What does IPO stand for?",
    options: [
      "International Public Option",
      "Initial Price Offering",
      "Initial Public Offering",
      "Investor Public Order"
    ],
    answer: 2,
    explanation: "IPO stands for Initial Public Offering."
  },
  {
    q: "What is a brokerage?",
    options: [
      "A trading platform or firm that executes trades",
      "A government agency",
      "A bank loan",
      "A stock index"
    ],
    answer: 0,
    explanation: "A brokerage executes trades for investors."
  },
  {
    q: "What primarily affects stock prices?",
    options: [
      "Supply and demand",
      "The company logo",
      "The weather",
      "Random guessing"
    ],
    answer: 0,
    explanation: "Supply and demand primarily affects stock prices."
  },
  {
    q: "What is investment risk?",
    options: [
      "Guaranteed profit",
      "The possibility of losing money",
      "Dividend growth",
      "A stock split"
    ],
    answer: 1,
    explanation: "Investment risk is the possibility of losing money."
  },
  {
    q: "What is a portfolio?",
    options: [
      "A collection of investments",
      "One single stock",
      "A trading fee",
      "A bond contract"
    ],
    answer: 0,
    explanation: "A portfolio is a collection of investments."
  },
  {
    q: "What is liquidity?",
    options: [
      "Company revenue",
      "Dividend payout",
      "How easily an asset can be converted into cash",
      "CEO compensation"
    ],
    answer: 2,
    explanation: "Liquidity is how easily an asset can be converted to cash."
  },
  {
    q: "What is an index fund?",
    options: [
      "A fund that tracks a specific market index",
      "A single company stock",
      "A government bond",
      "A short-term trading strategy"
    ],
    answer: 0,
    explanation: "An index fund tracks a market index."
  },
  {
    q: "What does ETF stand for?",
    options: [
      "Electronic Trade Fund",
      "Exchange Traded Fund",
      "Equity Transfer Fund",
      "Extended Trading Finance"
    ],
    answer: 1,
    explanation: "ETF stands for Exchange Traded Fund."
  },
  {
    q: "What is a limit order?",
    options: [
      "Buy or sell at a specific price",
      "Immediate trade at market price",
      "Canceling a trade",
      "Receiving dividends"
    ],
    answer: 0,
    explanation: "A limit order buys/sells at a specific price."
  },
  {
    q: "What is a market order?",
    options: [
      "Buy or sell immediately at the current price",
      "Setting a future price",
      "A dividend payment",
      "A short sale"
    ],
    answer: 0,
    explanation: "A market order executes immediately at current price."
  },
  {
    q: "Why is diversification important?",
    options: [
      "It reduces risk",
      "It guarantees profit",
      "It eliminates research",
      "It increases volatility"
    ],
    answer: 0,
    explanation: "Diversification reduces risk."
  },
  {
    q: "Define mutual fund.",
    options: [
      "A pool of money from many investors managed to invest in securities",
      "A single stock owned by one person",
      "A type of government tax",
      "A short-term loan"
    ],
    answer: 0,
    explanation:
      "A mutual fund pools money from many investors to invest in securities."
  },
  {
    q: "What is a recession?",
    options: [
      "Economic slowdown",
      "Stock rally",
      "IPO event",
      "Dividend increase"
    ],
    answer: 0,
    explanation: "A recession is an economic slowdown."
  },
  {
    q: "What is net worth?",
    options: [
      "Assets minus liabilities",
      "Stock price",
      "Company revenue",
      "Dividend yield"
    ],
    answer: 0,
    explanation: "Net worth is assets minus liabilities."
  },
  {
    q: "What is investing?",
    options: [
      "Growing money over time",
      "Gambling",
      "Immediate guaranteed profit",
      "Short selling only"
    ],
    answer: 0,
    explanation: "Investing is growing money over time."
  }
];

let currentQuestion = 0;
let score = 0;

function showQuizQuestion() {
  if (currentQuestion >= quizData.length) {
    document.getElementById("quizQuestion").textContent = "🎉 Quiz Completed!";
    document.getElementById("quizOptions").innerHTML = "";
    document.getElementById("quizFeedback").textContent = "";
    document.getElementById(
      "quizScore"
    ).textContent = `Your score: ${score} / ${quizData.length}`;
    return;
  }

  const qData = quizData[currentQuestion];
  document.getElementById("quizQuestion").textContent = qData.q;
  const optionsDiv = document.getElementById("quizOptions");
  optionsDiv.innerHTML = "";

  qData.options.forEach((optionText, index) => {
    const btn = document.createElement("button");
    btn.textContent = optionText;
    btn.style.display = "block";
    btn.style.margin = "8px 0";
    btn.onclick = () => checkAnswer(index);
    optionsDiv.appendChild(btn);
  });

  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("quizScore").textContent = "";
}

function checkAnswer(selectedIndex) {
  const qData = quizData[currentQuestion];
  const feedback = document.getElementById("quizFeedback");

  if (selectedIndex === qData.answer) {
    feedback.textContent = "✅ Correct!";
    score++;
  } else {
    feedback.textContent = `❌ Wrong. ${qData.explanation}`;
  }

  currentQuestion++;
  setTimeout(showQuizQuestion, 1500);
}
showQuizQuestion();

// Collapsible sections
const coll = document.getElementsByClassName("collapsible");
for (let i = 0; i < coll.length; i++) {
  coll[i].addEventListener("click", function () {
    this.classList.toggle("active");
    const content = this.nextElementSibling;
    if (content.style.maxHeight) {
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
}
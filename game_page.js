var player1_name = localStorage.getItem("player1_name");
var player2_name = localStorage.getItem("player2_name");

if (!player1_name || !player2_name) {
	window.location = "index.html";
}

function changePlayers() {
	localStorage.removeItem("player1_name");
	localStorage.removeItem("player2_name");
	window.location = "index.html";
}

var player1_score = 0;
var player2_score = 0;

var questionturn = "player1";
var answerturn = "player2";
var word = "";

document.getElementById("player1_name").innerHTML = player1_name;
document.getElementById("player2_name").innerHTML = player2_name;
document.getElementById("player1_score").innerHTML = player1_score;
document.getElementById("player2_score").innerHTML = player2_score;

updateTurnDisplay();

function updateTurnDisplay() {
	var qName = (questionturn == "player1") ? player1_name : player2_name;
	var aName = (answerturn == "player1") ? player1_name : player2_name;

	document.getElementById("player_question").innerHTML = "Question Turn: " + qName;
	document.getElementById("player_answer").innerHTML = "Answer Turn: " + aName;
	document.getElementById("ask_prompt").innerHTML = qName + ", type a secret word!";

	// Change page color theme based on whose turn it is to answer
	if (answerturn == "player1") {
		document.body.className = "game-page turn-p1";
		document.getElementById("p1_score_card").classList.add("active-turn");
		document.getElementById("p2_score_card").classList.remove("active-turn");
	} else {
		document.body.className = "game-page turn-p2";
		document.getElementById("p2_score_card").classList.add("active-turn");
		document.getElementById("p1_score_card").classList.remove("active-turn");
	}
}

function send() {
	var getWord = document.getElementById("word").value.trim();
	word = getWord.toLowerCase();

	if (word.length < 5) {
		document.getElementById("word_error").innerHTML = "Please enter a word with 5 or more letters!";
		return;
	}

	document.getElementById("word_error").innerHTML = "";

	// Make guessing a little hard: only show the first letter and at most a few others
	var masked = "";
	var shownCount = 0;
	var maxShown = Math.max(2, Math.floor(word.length / 3));

	for (var i = 0; i < word.length; i++) {
		if (i == 0) {
			masked = masked + word.charAt(i) + " ";
			shownCount = shownCount + 1;
		} else if (shownCount < maxShown && Math.random() < 0.3) {
			masked = masked + word.charAt(i) + " ";
			shownCount = shownCount + 1;
		} else {
			masked = masked + "_ ";
		}
	}

	var aName = (answerturn == "player1") ? player1_name : player2_name;

	var question = "<h3 class='card-heading'>" + aName + ", Guess the Word!</h3>";
	var wordBox = "<div id='word_display' class='word-puzzle'>" + masked + "</div>";
	var lengthInfo = "<p class='length-badge'>" + word.length + " letters</p>";
	var input = "<input type='text' id='answer' class='kahoot-input' placeholder='Type your guess...'>";
	var hintBox = "<div id='hint_box' class='hint-box'></div>";
	var btnRow = "<div class='btn-row'>" +
		"<button class='kahoot-btn btn-blue' onclick='check()'>CHECK</button>" +
		"<button class='kahoot-btn btn-yellow' onclick='skipTurn()'>SKIP</button>" +
		"</div>";

	document.getElementById("output").innerHTML = question + wordBox + lengthInfo + input + hintBox + btnRow;
	document.getElementById("output").classList.remove("hidden-card");
	document.getElementById("send_box").classList.add("hidden-card");
	document.getElementById("word").value = "";
}

function check() {
	var getAns = document.getElementById("answer").value.trim();
	var uttar = getAns.toLowerCase();
	var hintBox = document.getElementById("hint_box");

	if (uttar == "") {
		hintBox.innerHTML = "Type a guess first!";
		hintBox.className = "hint-box hint-neutral";
		return;
	}

	if (uttar == word) {
		if (answerturn == "player1") {
			player1_score = player1_score + 1;
			document.getElementById("player1_score").innerHTML = player1_score;
		} else {
			player2_score = player2_score + 1;
			document.getElementById("player2_score").innerHTML = player2_score;
		}

		hintBox.innerHTML = "🎉 Correct! +1 Point!";
		hintBox.className = "hint-box hint-correct";

		setTimeout(function() {
			switchTurn();
		}, 900);
	} else {
		// Subtle hint on how close they are
		var exactMatches = 0;
		var minLen = Math.min(uttar.length, word.length);
		for (var i = 0; i < minLen; i++) {
			if (uttar.charAt(i) == word.charAt(i)) {
				exactMatches = exactMatches + 1;
			}
		}

		var letterMatches = 0;
		for (var j = 0; j < uttar.length; j++) {
			if (word.indexOf(uttar.charAt(j)) != -1) {
				letterMatches = letterMatches + 1;
			}
		}

		var hintMessage = "";
		var hintClass = "hint-box ";

		if (exactMatches >= word.length - 1 || (exactMatches >= Math.floor(word.length * 0.7) && uttar.length == word.length)) {
			hintMessage = "🔥 Burning hot! You are SO close!";
			hintClass += "hint-hot";
		} else if (exactMatches >= Math.floor(word.length / 2) || letterMatches >= Math.floor(word.length * 0.6)) {
			hintMessage = "☀️ Warm! Several letters are on the right track.";
			hintClass += "hint-warm";
		} else if (letterMatches >= 2) {
			hintMessage = "🌤️ Getting warmer... a few letters match.";
			hintClass += "hint-lukewarm";
		} else {
			hintMessage = "❄️ Cold! Try a different word.";
			hintClass += "hint-cold";
		}

		if (uttar.length < word.length) {
			hintMessage = hintMessage + " (Too short)";
		} else if (uttar.length > word.length) {
			hintMessage = hintMessage + " (Too long)";
		}

		hintBox.innerHTML = hintMessage;
		hintBox.className = hintClass;
	}
}

function skipTurn() {
	var hintBox = document.getElementById("hint_box");
	hintBox.innerHTML = "The word was: <b>" + word + "</b>";
	hintBox.className = "hint-box hint-neutral";

	setTimeout(function() {
		switchTurn();
	}, 1100);
}

function switchTurn() {
	if (questionturn == "player1") {
		questionturn = "player2";
	} else {
		questionturn = "player1";
	}

	if (answerturn == "player1") {
		answerturn = "player2";
	} else {
		answerturn = "player1";
	}

	var nextAnswerPlayer = (answerturn == "player1") ? player1_name : player2_name;
	var nextQuestionPlayer = (questionturn == "player1") ? player1_name : player2_name;

	// Trigger PowerPoint-like slide transition graphic
	var slide = document.getElementById("slide_transition");
	document.getElementById("slide_title").innerHTML = nextAnswerPlayer + "'s Turn to Guess!";
	document.getElementById("slide_subtitle").innerHTML = nextQuestionPlayer + " will pick the next secret word";

	if (answerturn == "player1") {
		slide.className = "slide-overlay slide-p1 show-slide";
	} else {
		slide.className = "slide-overlay slide-p2 show-slide";
	}

	// Update colors and reset cards midway through the slide
	setTimeout(function() {
		updateTurnDisplay();
		document.getElementById("output").innerHTML = "";
		document.getElementById("output").classList.add("hidden-card");
		document.getElementById("send_box").classList.remove("hidden-card");
	}, 400);

	setTimeout(function() {
		slide.classList.remove("show-slide");
	}, 1500);
}

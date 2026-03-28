// Decision Making & Recursion Exercises

const readline = require('readline')

// ==========================================
// DECISION MAKING 1: Leap Year Checker
// ==========================================

function isLeapYear(year) {
	if (year % 400 === 0) {
		return true
	} else if (year % 100 === 0) {
		return false
	} else if (year % 4 === 0) {
		return true
	} else {
		return false
	}
}

// ==========================================
// DECISION MAKING 2: Ticket Pricing
// ==========================================

function getTicketPrice(age) {
	if (age <= 0) {
		return 'Invalid age'
	} else if (age <= 12) {
		return '$10 (Child)'
	} else if (age <= 17) {
		return '$15 (Teenager)'
	} else {
		return '$20 (Adult)'
	}
}

// ==========================================
// RECURSION 1: Fibonacci Sequence
// ==========================================

function fibonacci(n) {
	if (n < 0) return 'Invalid input'
	if (n === 0) return 0
	if (n === 1) return 1
	return fibonacci(n - 1) + fibonacci(n - 2)
}

// ==========================================
// RECURSION 2: Palindrome Checker
// ==========================================

function isPalindrome(str) {
	// Clean the string: remove non-alphanumeric, convert to lowercase
	const cleaned = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()

	function check(s) {
		// Base case: 0 or 1 characters left
		if (s.length <= 1) return true

		// Compare first and last characters
		if (s[0] !== s[s.length - 1]) return false

		// Recurse on the inner substring
		return check(s.slice(1, -1))
	}

	return check(cleaned)
}

// ==========================================
// PRESET TESTS
// ==========================================

function runTests() {
	console.log('========================================')
	console.log('DECISION MAKING: Leap Year Checker')
	console.log('========================================')

	const years = [1900, 2000, 2020, 2023, 2024, 1600, 1700, 2100]
	years.forEach((year) => {
		console.log(`  ${year} -> ${isLeapYear(year) ? 'Leap Year' : 'Not a Leap Year'}`)
	})

	console.log('\n========================================')
	console.log('DECISION MAKING: Ticket Pricing')
	console.log('========================================')

	const ages = [5, 10, 12, 13, 15, 17, 18, 25, 65]
	ages.forEach((age) => {
		console.log(`  Age ${age.toString().padStart(2)} -> ${getTicketPrice(age)}`)
	})

	console.log('\n========================================')
	console.log('RECURSION: Fibonacci Sequence')
	console.log('========================================')

	console.log('  n  | F(n)')
	console.log('  ---|-----')
	for (let i = 0; i <= 10; i++) {
		console.log(`  ${i.toString().padStart(2)} | ${fibonacci(i)}`)
	}

	console.log('\n========================================')
	console.log('RECURSION: Palindrome Checker')
	console.log('========================================')

	const strings = [
		'racecar',
		'hello',
		'A man, a plan, a canal: Panama',
		'Was it a car or a cat I saw?',
		'No lemon, no melon',
		'JavaScript',
		'madam',
		'12321',
	]
	strings.forEach((str) => {
		console.log(`  "${str}" -> ${isPalindrome(str) ? 'Palindrome' : 'Not a Palindrome'}`)
	})
}

// ==========================================
// INTERACTIVE MODE
// ==========================================

function runInteractive() {
	const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

	function showMenu() {
		console.log('\n1. Leap Year Checker')
		console.log('2. Ticket Pricing')
		console.log('3. Fibonacci Number')
		console.log('4. Palindrome Checker')
		console.log('5. Exit')

		rl.question('\nChoose an exercise: ', (option) => {
			switch (option) {
				case '1':
					rl.question('Enter a year: ', (year) => {
						const y = parseInt(year)
						if (isNaN(y)) {
							console.log('Please enter a valid number.')
						} else {
							console.log(`${y} is ${isLeapYear(y) ? 'a Leap Year' : 'Not a Leap Year'}`)
						}
						showMenu()
					})
					break
				case '2':
					rl.question('Enter your age: ', (age) => {
						const a = parseInt(age)
						if (isNaN(a)) {
							console.log('Please enter a valid number.')
						} else {
							console.log(`Ticket price: ${getTicketPrice(a)}`)
						}
						showMenu()
					})
					break
				case '3':
					rl.question('Enter n (0-30): ', (n) => {
						const num = parseInt(n)
						if (isNaN(num) || num < 0) {
							console.log('Please enter a valid non-negative number.')
						} else if (num > 30) {
							console.log('Please enter n <= 30 (recursive approach is slow for large n).')
						} else {
							console.log(`Fibonacci(${num}) = ${fibonacci(num)}`)
						}
						showMenu()
					})
					break
				case '4':
					rl.question('Enter a string: ', (str) => {
						console.log(`"${str}" is ${isPalindrome(str) ? 'a Palindrome' : 'Not a Palindrome'}`)
						showMenu()
					})
					break
				case '5':
					console.log('Goodbye!')
					rl.close()
					break
				default:
					console.log('Invalid option.')
					showMenu()
			}
		})
	}

	console.log('========================================')
	console.log('DECISION MAKING & RECURSION EXERCISES')
	console.log('========================================')
	showMenu()
}

// ==========================================
// MAIN
// ==========================================

if (process.argv[2] === '--interactive') {
	runInteractive()
} else {
	runTests()
}

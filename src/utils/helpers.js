const hyphenToSpace = (string) => {
	return string.replace(/-/g, " ");
};

const slashToSpace = (string) => {
	return string.replace(/\//g, " ");
};

const capitalizeFirstLetters = (string) => {
	let theString = string.split(" ");
	let newString = "";
	theString.forEach(
		(e) => {
			newString += e.charAt(0).toUpperCase() + e.slice(1) + " ";
		}
		//   return string.charAt(0).toUpperCase() + string.slice(1);
	);
	return newString;
};

const spaceToHypen = (string) => {
	return string.replace(/ /g, "-");
};

// For Password

const passwordRequirements = [
  { re: /[0-9]/ },
  { re: /[a-z]/ },
  { re: /[A-Z]/ },
  { re: /[$&+,:;=?@#|'<>.^*()%!-_]/ }
];

function getStrengthLevel(password) {
  const passed = passwordRequirements.reduce((acc, req) => acc + req.re.test(password), 0);
  const hasLength = password.length >= 8;
  // 0: very weak, 1: weak, 2: fair, 3: strong
  if (passed <= 1) return 0;
  if (passed === 2) return 1;
  if (passed === 3) return 2;
  if (passed === passwordRequirements.length && hasLength) return 3;
  return 2;
}

const strengthLabels = ['Very weak', 'Weak', 'Fair', 'Strong'];

export {
	hyphenToSpace,
	spaceToHypen,
	capitalizeFirstLetters as capitalizeFirstLetter,
	slashToSpace,
	getStrengthLevel, 
	strengthLabels,
};

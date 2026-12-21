function convertToRoman(num) {
  	const obj = {
      0:['M',1000],
      2:['D', 500],
      4:['C', 100],	   
      6:['L', 50],
      8:['X', 10],
      10:['V', 5],
      12:['I', 1]
    };
	const newObj = {
      0:['M',1000],
	  1:['CM', 900], 
      2:['D', 500],
	  3:['CD', 400],
      4:['C', 100],
	  5:['XC', 90],	   
      6:['L', 50],
	  7:['XL', 40], 
      8:['X', 10],
	  9:['IX', 9], 
      10:['V', 5],
	  11:['IV', 4], 
      12:['I', 1]
    };
  //your code here
	while(num !==0) {
	let count = 0;
	let result = "";
	let objLength = Object.keys(newObj).length-1;
	for(let i=0; i<=objLength; i++) {	
		count = Math.floor(num / newObj[i][1]);
		if(count > 0) {
			num = Math.floor(num % newObj[i][1]);
			for(let j=0; j<=count-1; j++) {
				result += newObj[i][0]
			}			
		}
	}
	return result;
  }

}
// You can test your code by running the above function and printing it to console by pressing the run button at the top. To run it with input 36, uncomment the following line

console.log(convertToRoman(36));




// do not edit below this line
module.exports = convertToRoman

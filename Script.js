document.getElementById('calculateBtn').addEventListener('click', function getDOB(){
  const DOBInput = document.getElementById('inputDOB').value;
  const CurrentDateInput = document.getElementById('CurrentDate').value;
  if(!DOBInput || !CurrentDateInput){
    alert('Please enter  both Date of Birth and Current Date.');
    return;
  }
  const dob = new Date(DOBInput);
  const currentDate = new Date(CurrentDateInput);
  let age = currentDate.getFullYear() - dob.getFullYear();
  const monthDifference = currentDate.getMonth() - dob.getMonth();
    if(monthDifference < 0 || (monthDifference === 0 && currentDate.getDate() < dob.getDate())){
      age--;
    }
    document.getElementById('CurrentAge').textContent = `Your age is ${age} years.`;
    if (age < 0){
      document.getElementById('CurrentAge').textContent = `Invalid.`;
    }
});
var typed = new Typed(".typing", {
  strings: ["strawberry", "Mango", "Apple", "Kiwi", "banana", "Watermelon"],
  typeSpeed: 100,
  backSpeed: 60,
  loop: true,
});
function validation() {
  if (document.myForm.name.value == "") {
    document.getElementById("result").innerHTML = "At least six letter";
    return false;
  } else if (document.myForm.name.value.length < 6) {
    document.getElementById("result").innerHTML = "At Least six letter";
    return false;
  }
  if (document.myForm.phone.value == "") {
    document.getElementById("result-1").innerHTML = "write your phone";
    return false;
  }
  if (document.myForm.phone.value == "") {
    document.getElementById("result-1").innerHTML = "write your phone";
    return false;
  }
  if (document.myForm.amount.value == "") {
    document.getElementById("result-2").innerHTML =
      "write the amount you're need";
    return false;
  } else if (document.myForm.amount.value <= 2) {
    document.getElementById("result-2").innerHTML = "At Least 3";
    return false;
  }
  if (document.myForm.order.value == "") {
    document.getElementById("result-3").innerHTML = "write your order";
    return false;
  }
  if (document.myForm.address.value == "") {
    document.getElementById("result-4").innerHTML = "write your Address";
    return false;
  }
}

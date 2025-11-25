function clickme(inputId, outputId) {
    var username = document.getElementById(inputId).value;
    document.getElementById(outputId).innerHTML = username;
}

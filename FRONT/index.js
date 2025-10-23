var input = document.querySelectorAll("div input")
var label = document.querySelectorAll('div label')
var _class = "absolute, top-[50%], transform, translate-y-[-50%]"
var _class_i = "absolute, top-[50%], transform, translate-y-[-50%]"
for (let index = 0; index < input.length; index++) {
    var element = input[index];


    element.addEventListener('keyup', function () {
        var text_T = element.value
        if (text_T.length > 0) {
            label[index].classList.remove("opacity-0")
            label[index].classList.add("opacity-1")
        } else {

            label[index].classList.remove("opacity-1")
            label[index].classList.add("opacity-0")
        }
    })

}

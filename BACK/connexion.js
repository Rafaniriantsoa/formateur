
// CONNEXION

var api = 'http://localhost/projet_semestre_1/backend/formateurs/api/authentification/login.php?'

var se_connecter = document.querySelector('#se_connecter')
var message = document.querySelector('#message')

var fData = new FormData()

var data_connexion = {
    email: document.querySelector('#email'),
    mot_de_passe: document.querySelector('#mot_de_passe'),
}

se_connecter.addEventListener('click', () => {

    for (let index = 0; index < Object.entries(data_connexion).length; index++) {
        var element = Object.entries(data_connexion)[index];
        fData.append(element[0], element[1].value)
    }

    fetch(api, {method: 'POST', body: fData})
        .then((reponse) => {
            return reponse.json()
        })
        .then((reponse) => {
            if (isNaN(Number(reponse.result))) {
                message.innerHTML = `<span>${reponse.result}</span>`
            } else {
                document.forms['form-connexion'].reset()
                message.innerHTML = ``
                window.location = "http://localhost:5173/";
            }
            console.log(reponse)
        })
})

function Validacija() 
{
    let imeiprezime = document.getElementById("imeiprezime").value;
    if(imeiprezime == "") 
    {
        alert("Polje je obavezno!");
        return;
    }
    else if(!(/^[A-Za-z]+ [A-Za-z]+$/.test(imeiprezime)))
    {
        alert("Ime i prezime moraju biti odvojeni razmakom i sadrzati samo mala i velika slova!");
        return;
    }
    let email = document.getElementById("email").value;
    if(email != "")
    {
        if(!(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)))
    {
        alert("Niste dobro uneli mejl!");
        return;
    }
    }
    let grad = document.getElementById("grad").value;
    if(grad == "")
    {
        alert("Polje je obavezno!");
        return;
    }
    let ocena = document.getElementById("ocena").value;
    if(ocena<1 || ocena>5)
    {
        alert("Ocena moze biti od 1 do 5!");
        return;
    }
    else if(!(/^[0-9]+$/.test(ocena)))
    {
        alert("Mozete uneti samo brojeve!");
        return;
    }
    let utisci = document.forma.utisak;
    let izabrani = [];
    for (let i = 0; i < utisci.length; i++) 
    {
        if (utisci[i].checked) 
        {
            izabrani.push(utisci[i].value);
        }
    }
    if (izabrani.length === 0) 
    {
        alert("Polje je obavezno!");
        return;
    }
    document.getElementById("rezultat").innerHTML = "Korisnik " + imeiprezime + " je ocenio/la grad " + grad + " ocenom " + ocena + " i postavio utisak: " + izabrani.join(", ") + ".";
}
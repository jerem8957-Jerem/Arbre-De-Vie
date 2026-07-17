<! DOCTYPE html>
<html>
<head>
        <title>Eglise Arbre de Vie</title>
        <link rel="stylesheet"
href="style . css">
</head>

<body>

    <h1>Bienvenue à l'Eglise Arbre de Vie</h1>

    <p>Une communauté qui partage  l'amour de Dieu et la foi.</p>
<script>
const form = document.getElementById("contact-form");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = new FormData(form);

    try {
        const response = await fetch("https://formspree.io/f/mkodjgeq", {
            method: "POST",
            body: data,
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            alert("✅ Votre message a été envoyé avec succès !");
            form.reset();
        } else {
            alert("❌ Une erreur est survenue. Veuillez réessayer.");
        }
    } catch (error) {
        alert("❌ Impossible d'envoyer le message. Vérifiez votre connexion Internet.");
    }
});
</script>

</body>
</html>
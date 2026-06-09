function previewImage(event){

    const file = event.target.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(e){

        const image = document.getElementById("previewMain");

        image.src = e.target.result;
        image.style.display = "block";

        document.getElementById("mainIcon").style.display = "none";
        document.getElementById("plusIcon").style.display = "none";
    }

    reader.readAsDataURL(file);
}

function previewThumb(event, number){

    const file = event.target.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(e){

        const preview =
        document.getElementById(`thumbPreview${number}`);

        preview.src = e.target.result;
        preview.style.display = "block";

        document.getElementById(`thumbIcon${number}`)
        .style.display = "none";
    }

    reader.readAsDataURL(file);
}

function previewRelated(event, number){

    const file = event.target.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(e){

        const preview =
        document.getElementById(`relatedPreview${number}`);

        preview.src = e.target.result;
        preview.style.display = "block";

        document.getElementById(`relatedIcon${number}`)
        .style.display = "none";
    }

    reader.readAsDataURL(file);
}
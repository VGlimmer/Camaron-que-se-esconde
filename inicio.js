class Inicio extends Phaser.Scene {

    constructor(){
        super("Inicio");
    }

    create(){

        // fondo
        this.cameras.main.setBackgroundColor("#1a1a1a");
        this.add.image(750, 600, 'CAMACIO').setScale(0.5);
       
        // titulo
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 120,
            "¡Welcome!",
            {
                fontSize: "40px",
                color: "#ffee00"
            }
        ).setOrigin(0.5);

        // instrucciones
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 40,
            "Elimina las imagenes y algo magico pasara",
            {
                fontSize: "22px",
                align: "center",
                color: "#ffffff"
            }
        ).setOrigin(0.5);

        // boton jugar
        let boton = this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 + 80,
            "ENTRA",
            {
                fontSize: "32px",
                color: "#ff0000",
                backgroundColor: "#000",
                padding: { x: 20, y: 10 }
            }
        ).setOrigin(0.5);

        boton.setInteractive();

        boton.on("pointerdown", () => {
            this.scene.start("Juego");
        });

        // efecto hover
        boton.on("pointerover", () => {
            boton.setStyle({ color: "#ffff00" });
        });

        boton.on("pointerout", () => {
            boton.setStyle({ color: "#ff0909" });
        });

    }

}
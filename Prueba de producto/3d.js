const canvas = document.getElementById("renderCanvas");
const engine = new BABYLON.Engine(canvas, true);

const createScene = () => {
  const scene = new BABYLON.Scene(engine);
  scene.clearColor = new BABYLON.Color4(0.92, 0.96, 0.98, 1);

  // Cámara (producto)
  const camera = new BABYLON.ArcRotateCamera(
    "camera",
    BABYLON.Tools.ToRadians(90), // rotación inicial 30°
    BABYLON.Tools.ToRadians(75),
    4,
    new BABYLON.Vector3(0, 1, 0),
    scene
  );
  camera.attachControl(canvas, true);
  camera.lowerRadiusLimit = 1.8;
  camera.upperRadiusLimit = 5;

  // Luz
 // Luces
    const hemiLight = new BABYLON.HemisphericLight("hemi", new BABYLON.Vector3(0, 1, 0), scene);
    hemiLight.intensity = 0.6;

    const sun = new BABYLON.DirectionalLight("sun", new BABYLON.Vector3(-1, -2, -1), scene);
    sun.position = new BABYLON.Vector3(20, 40, 20);
    sun.intensity = 1.2;

    // HDRI
    scene.environmentTexture = BABYLON.CubeTexture.CreateFromPrefilteredData(
        "./textures/venice_sunset.env",
        scene
    );
    const light = new BABYLON.HemisphericLight(
  "light",
  new BABYLON.Vector3(0, 1, 0),
  scene
);
light.intensity = 1.5;

// Cargar modelo
BABYLON.SceneLoader.Append("./model/", "radioxd.gltf", scene,
  () => {
    console.log("GLB OK desde 3ds Max");

    // Reproducir todas las animaciones
    scene.animationGroups.forEach(anim => {
        anim.start(true);
  

    // Detener todo a los 5 segundos
    setTimeout(() => {
        scene.animationGroups.forEach(anim => {
            anim.stop();
        });
    }, 5000); // 5000 ms = 5 segundos

});
      const root = scene.meshes[0];
      

      // 🔥 Giro del producto 30°
      root.rotation.y = BABYLON.Tools.ToRadians(30);

      // Escala si es necesario
      root.scaling.scaleInPlace(1);
      scene.meshes.forEach(mesh => {
    if (mesh.material && mesh.material.name === "vidrio") {

        const glass = new BABYLON.PBRMaterial("glass", scene);

        // ACTIVAR transparencia real
        glass.transparencyMode = BABYLON.PBRMaterial.PBRMATERIAL_ALPHABLEND;

        glass.alpha = 0.15;  // << ESTE es el truco
        glass.metallic = 0;
        glass.roughness = 0.05;

        // Refracción
        glass.subSurface.isRefractionEnabled = true;
        glass.subSurface.indexOfRefraction = 1.5;
        glass.subSurface.maximumThickness = 0.6;

        glass.environmentIntensity = 2;

        mesh.material = glass;
        
    }
});
    }
  );
  

  return scene;
};


const scene = createScene();

// Loop
engine.runRenderLoop(() => {
  scene.render();
});


// Responsive
window.addEventListener("resize", () => {
  engine.resize();
});

        

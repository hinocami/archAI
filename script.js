// Architectural Portfolio Data & Logic (Heejin Park)
const projectsData = [
    {
        id: 1,
        title: "Pearlism : 진주 결정을 닮은 비정형 곡선 주택",
        category: "residential",
        year: "1학년 주택설계 스튜디오",
        tools: "AutoCAD · SketchUp",
        formKeyword: "직선이 없는 유기적 비정형 곡면 매스 (Organic Freeform Curve)",
        concept: "건물 전체에서 직선과 직각을 배제하고, 자연 속에서 오랜 시간 빚어진 진주 결정처럼 모든 면이 부드럽고 연속적인 곡면으로 이어지는 주거 공간입니다. 벽과 지붕, 내부 실의 경계가 유려한 곡선을 따라 자연스럽게 전환되며 거주자의 시선과 동선에 끊김 없는 공간적 흐름을 선사합니다.",
        panelImage: "images/panel1.jpg",
        fallbackImage: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 2,
        title: "Arc & Ark : 아치형 외피가 둘러진 근린상업시설",
        category: "commercial",
        year: "2학년 근린상업시설 설계",
        tools: "AutoCAD · Revit · SketchUp",
        formKeyword: "다층 연속 아치 외피 (Multi-layered Arch Envelope)",
        concept: "건물의 각 층을 감싸는 아치형 외피가 리드미컬한 입면 질서를 형성하는 근린상업 건축입니다. 층층마다 반복되고 변주되는 아치의 곡선은 도심 가로에 부드러운 표정을 부여하며, 아치 프레임이 만들어내는 반외부 테라스와 깊은 음영을 통해 방문객을 자연스럽게 실내 상업 공간으로 이끕니다.",
        panelImage: "images/panel2.jpg",
        fallbackImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 3,
        title: "혜류재 (惠流齋) : J자 처마로 열린 복합문화시설",
        category: "cultural",
        year: "2학년 복합문화시설 설계",
        tools: "AutoCAD · SketchUp · Revit",
        formKeyword: "직육면체 매스와 J자 곡선 처마의 대비 (J-Curve Eave Opening)",
        concept: "상부는 단정하고 정제된 직육면체 매스를 유지하되, 건물이 땅과 만나는 하단부 처마만을 J자 곡선 형태로 부드럽게 들어 올려 개방한 복합문화시설입니다. 절제된 상부 매스와 유려하게 열려 있는 J자 처마의 극적인 대비를 통해 외부 보행 가로와 내부 문화 프로그램이 경계 없이 소통하는 열린 광장을 구현했습니다.",
        panelImage: "images/panel3.jpg",
        fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    }
];

// --- 1. Project Modal Logic (Single Full Panel Viewer) ---
function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;

    const modalBody = document.getElementById('modal-content-body');
    modalBody.innerHTML = `
        <div style="margin-bottom: 1.5rem; padding-right: 2.5rem;">
            <span style="color: var(--text-muted); font-size: 0.82rem; font-weight: 600; letter-spacing: 0.8px;">${project.category.toUpperCase()} · ${project.year}</span>
            <h2 style="font-family: var(--font-heading); font-size: 1.9rem; margin: 0.4rem 0 0.8rem 0; color: var(--text-primary);">${project.title}</h2>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.8rem; background: var(--bg); padding: 1.3rem 1.5rem; border-radius: var(--radius-md); border: 1px solid var(--border);">
            <div><strong style="color: var(--text-primary); font-size: 0.85rem;">사용 프로그램</strong><br><span style="color: var(--text-secondary); font-size: 0.92rem;">${project.tools}</span></div>
            <div><strong style="color: var(--text-primary); font-size: 0.85rem;">핵심 조형 언어</strong><br><span style="color: var(--text-secondary); font-size: 0.92rem;">${project.formKeyword}</span></div>
        </div>

        <div style="margin-bottom: 2rem;">
            <h4 style="margin-bottom: 0.5rem; color: var(--text-primary); font-size: 0.95rem;">설계 개념 (Design Statement)</h4>
            <p style="color: var(--text-secondary); line-height: 1.85; font-size: 0.96rem;">${project.concept}</p>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.8rem;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h4 style="color: var(--text-primary); font-size: 0.95rem;">설계 판넬 전체 보기 (Full Presentation Panel)</h4>
                <span style="font-size: 0.78rem; color: var(--text-muted);">다이어그램 · 도면 · 투시도 통합 판넬</span>
            </div>
            <div style="background: var(--bg); padding: 0.8rem; border-radius: var(--radius-md); border: 1px solid var(--border);">
                <img src="${project.panelImage}" onerror="this.src='${project.fallbackImage}'" alt="${project.title} 전체 판넬" style="width: 100%; height: auto; display: block; border-radius: 6px;" loading="lazy">
            </div>
        </div>
        
        <div style="margin-top: 2rem; text-align: right;">
            <a href="#design-rationale" class="btn-secondary" onclick="closeProjectModal()">
                <span class="sparkle">✦</span> 관점별 설계 해설 보기 ↗
            </a>
        </div>
    `;

    document.getElementById('project-modal').classList.add('show');
}

function closeProjectModal(e) {
    if (!e || e.target.id === 'project-modal' || e.target.classList.contains('btn-close') || e.target.tagName === 'A') {
        document.getElementById('project-modal').classList.remove('show');
    }
}

// --- 2. Filter Button Logic ---
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// --- 3. Three.js Interactive 3D Massing Viewer (Gallery Monochrome Style) ---
let scene, camera, renderer, controls, massGroup;
let isWireframe = false;
let isRotating = false;

function initThreeViewer() {
    const container = document.getElementById('three-canvas-wrap');
    if (!container) return;

    // Scene & Camera (Light Gallery Studio Tone)
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf1f1ef);

    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(24, 18, 28);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // OrbitControls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.02;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.65);
    dirLight.position.set(20, 40, 20);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const dirLight2 = new THREE.DirectionalLight(0xd4d4d8, 0.35);
    dirLight2.position.set(-20, 15, -20);
    scene.add(dirLight2);

    // Architectural Ground Grid (Subtle Monochrome)
    const gridHelper = new THREE.GridHelper(48, 48, 0xa1a1aa, 0xe4e4e7);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // Conceptual Curvilinear & Massing Study
    massGroup = new THREE.Group();

    const whiteClayMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.35,
        metalness: 0.05
    });

    const stoneMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4d4d8,
        roughness: 0.45,
        metalness: 0.08
    });

    const translucentMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x71717a,
        transparent: true,
        opacity: 0.32,
        roughness: 0.15
    });

    // 1. J-Curve Open Eave Base (Curved Cylinder Segment)
    const eaveGeo = new THREE.CylinderGeometry(7.5, 7.5, 3.2, 48, 1, true, 0, Math.PI * 1.35);
    const podium = new THREE.Mesh(eaveGeo, stoneMaterial);
    podium.material.side = THREE.DoubleSide;
    podium.position.set(0, 1.6, 0);
    podium.name = 'podium';
    massGroup.add(podium);

    // 2. Upper Rectilinear Volume (Contrast with Curve)
    const tower = new THREE.Mesh(new THREE.BoxGeometry(11, 7.5, 9), whiteClayMaterial);
    tower.position.set(0, 7.2, 0);
    tower.castShadow = true;
    tower.name = 'tower';
    massGroup.add(tower);

    // 3. Organic Fluid Core (Pearl-like Ellipsoid Void)
    const sphereGeo = new THREE.SphereGeometry(3.2, 36, 36);
    sphereGeo.scale(1.2, 0.9, 1.0);
    const atrium = new THREE.Mesh(sphereGeo, translucentMaterial);
    atrium.position.set(3.5, 3.2, 3.2);
    atrium.name = 'atrium';
    massGroup.add(atrium);

    // 4. Layered Arch Envelope Ring
    const archGeo = new THREE.TorusGeometry(6.8, 0.35, 16, 64, Math.PI);
    const roof = new THREE.Mesh(archGeo, whiteClayMaterial);
    roof.position.set(0, 3.5, 4.6);
    roof.name = 'roof';
    massGroup.add(roof);

    scene.add(massGroup);

    // Resize Handler
    window.addEventListener('resize', () => {
        if (!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    // Animate Loop
    function animate() {
        requestAnimationFrame(animate);
        if (isRotating && massGroup) {
            massGroup.rotation.y += 0.004;
        }
        controls.update();
        renderer.render(scene, camera);
    }
    animate();

    // Button Events
    document.getElementById('btn-mode-wire').addEventListener('click', function() {
        isWireframe = !isWireframe;
        this.classList.toggle('active', isWireframe);
        massGroup.traverse(child => {
            if (child.isMesh && child.material) {
                child.material.wireframe = isWireframe;
            }
        });
    });

    document.getElementById('btn-mode-rotate').addEventListener('click', function() {
        isRotating = !isRotating;
        this.classList.toggle('active', isRotating);
        this.innerText = isRotating ? 'Auto Rotate OFF' : 'Auto Rotate ON';
    });

    document.getElementById('btn-mode-reset').addEventListener('click', function() {
        camera.position.set(24, 18, 28);
        controls.target.set(0, 4.5, 0);
        if (massGroup) massGroup.rotation.y = 0;
        resetMassHighlight();
    });

    loadStaticGltfIfExists('models/building.glb');
}

// GLTF / GLB Loader Logic
const gltfLoader = new THREE.GLTFLoader();

function loadStaticGltfIfExists(modelUrl) {
    gltfLoader.load(
        modelUrl,
        function (gltf) {
            applyLoadedModel(gltf.scene, 'building.glb');
        },
        undefined,
        function () {
            console.log('Default conceptual curve mass loaded.');
        }
    );
}

function handleModelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    gltfLoader.load(
        fileUrl,
        function (gltf) {
            applyLoadedModel(gltf.scene, file.name);
            URL.revokeObjectURL(fileUrl);
        },
        function (xhr) {
            if (xhr.total > 0) {
                document.getElementById('anno-title').innerText = `3D 모델 로딩 중... (${Math.round((xhr.loaded / xhr.total) * 100)}%)`;
            }
        },
        function () {
            alert('.glb 또는 .gltf 파일을 불러오는 중 오류가 발생했습니다. 파일 형식을 확인해주세요.');
        }
    );
}

function applyLoadedModel(modelScene, modelName) {
    if (massGroup) {
        scene.remove(massGroup);
    }

    const box = new THREE.Box3().setFromObject(modelScene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = maxDim > 0 ? (18 / maxDim) : 1;
    modelScene.scale.set(scale, scale, scale);

    modelScene.position.x = -center.x * scale;
    modelScene.position.y = -box.min.y * scale;
    modelScene.position.z = -center.z * scale;

    massGroup = new THREE.Group();
    massGroup.add(modelScene);
    scene.add(massGroup);

    camera.position.set(24, 18, 28);
    controls.target.set(0, 6, 0);

    document.getElementById('anno-title').innerText = `로드 완료: ${modelName}`;
    document.getElementById('anno-desc').innerText = `업로드한 3D 모델이 뷰어에 적용되었습니다. 마우스 드래그로 회전하고 스크롤로 확대하여 형태를 살펴보세요.`;
}

// 3D Mass Highlight & Spatial Description
const partAnnotations = {
    podium: {
        title: "01. J자 곡선 처마부 (혜류재 컨셉)",
        desc: "직육면체 매스의 하단부만을 J자 곡선 형태로 부드럽게 들어 올려, 지상 보행 흐름을 건물 내부 문화 공간으로 자연스럽게 끌어들이는 열린 진입부입니다."
    },
    tower: {
        title: "02. 상부 절제 매스 (Upper Volume)",
        desc: "하부의 역동적인 곡선 열림과 대비되는 단정하고 비례감 있는 상부 볼륨으로, 전시·문화 프로그램의 안정적인 공간감을 형성합니다."
    },
    atrium: {
        title: "03. 유기적 비정형 매스 (Pearlism 컨셉)",
        desc: "직선 없이 모든 면이 진주 결정처럼 유려하게 이어지는 비정형 곡면으로, 빛의 반사와 공간의 부드러운 연속성을 극대화합니다."
    },
    roof: {
        title: "04. 다층 아치 외피 (Arc & Ark 컨셉)",
        desc: "층층마다 반복되는 아치형 곡선 외피가 입면에 깊이감과 리듬을 부여하며, 가로 보행자에게 친근한 스케일의 경계를 만듭니다."
    }
};

function highlightPart(partName) {
    if (!massGroup) return;

    document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget?.classList.add('active');

    massGroup.children.forEach(mesh => {
        if (mesh.name === partName) {
            mesh.material = new THREE.MeshStandardMaterial({
                color: 0x18181b,
                roughness: 0.25,
                metalness: 0.15,
                wireframe: isWireframe
            });
            mesh.material.side = THREE.DoubleSide;
        } else {
            mesh.material = new THREE.MeshStandardMaterial({
                color: 0xd4d4d8,
                roughness: 0.6,
                transparent: true,
                opacity: 0.35,
                wireframe: isWireframe
            });
            mesh.material.side = THREE.DoubleSide;
        }
    });

    const info = partAnnotations[partName];
    if (info) {
        document.getElementById('anno-title').innerText = info.title;
        document.getElementById('anno-desc').innerText = info.desc;
    }
}

function resetMassHighlight() {
    if (!massGroup) return;
    document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));

    const whiteClayMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.35,
        metalness: 0.05,
        wireframe: isWireframe
    });

    const stoneMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4d4d8,
        roughness: 0.45,
        metalness: 0.08,
        wireframe: isWireframe
    });
    stoneMaterial.side = THREE.DoubleSide;

    const translucentMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x71717a,
        transparent: true,
        opacity: 0.32,
        roughness: 0.15,
        wireframe: isWireframe
    });

    massGroup.children.forEach(mesh => {
        if (mesh.name === 'podium') mesh.material = stoneMaterial;
        else if (mesh.name === 'atrium') mesh.material = translucentMaterial;
        else mesh.material = whiteClayMaterial;
    });

    document.getElementById('anno-title').innerText = "곡선과 매스의 조화 (Curvilinear Harmony)";
    document.getElementById('anno-desc').innerText = "직선의 단정함과 유려한 곡선의 역동성이 대비·조화되며, 사람들의 동선과 시선을 자연스럽게 건물 내부로 이끄는 공간 구성입니다.";
}

// --- 4. Audience-Tailored 30-Sec Briefing Logic ---
const briefingData = {
    concept: {
        tag: "PROJECT 01 · PEARLISM (RESIDENTIAL)",
        title: "직선을 배제한 비정형 곡면으로 빚어낸 자연 진주 결정의 주거 미학",
        bullets: [
            "1학년 주택설계 'Pearlism'은 인위적인 직각의 구획을 벗어나, 모든 벽면과 지붕이 진주 결정처럼 유려하게 이어지는 비정형 곡선 주택입니다.",
            "곡면을 따라 부드럽게 굴절되는 자연광이 실내 벽면에 시시각각 다른 명암의 그라데이션을 만들어냅니다.",
            "AutoCAD의 정밀한 곡률 작도와 SketchUp 3D 모델링을 통해 유기적 형태가 실제 생활 동선과 조화를 이루도록 구현했습니다."
        ]
    },
    urban: {
        tag: "PROJECT 02 · ARC & ARK (COMMERCIAL)",
        title: "층층마다 둘러진 아치 외피가 만드는 가로의 리듬과 깊이감",
        bullets: [
            "2학년 근린상업시설 'Arc & Ark'는 전 층을 감싸는 아치형 외피(Arch Envelope)를 통해 도심 가로에 우아하고 친근한 표정을 부여합니다.",
            "반복되는 아치 프레임은 외부와 내부 사이의 완충 공간(테라스·회랑)을 형성하여 보행자의 시선과 발길을 자연스럽게 머물게 합니다.",
            "AutoCAD · Revit · SketchUp을 연계하여 아치 입면의 비례와 층별 상업 프로그램의 개방성을 체계적으로 조율했습니다."
        ]
    },
    structure: {
        tag: "PROJECT 03 · 혜류재 (CULTURAL)",
        title: "절제된 직육면체 매스와 J자 곡선 처마의 극적인 개방성",
        bullets: [
            "2학년 복합문화시설 '혜류재(惠流齋)'는 단정한 네모 반듯한 매스를 기본으로 하되, 땅과 맞닿는 하단 처마만을 J자 곡선으로 말아 올린 조형이 핵심입니다.",
            "무겁고 닫혀 있을 수 있는 문화시설의 저층부를 J자 처마의 유려한 곡선으로 열어줌으로써, 주변 도시 맥락과 시민들을 부드럽게 환대합니다.",
            "직선의 정제미와 곡선의 역동성이 한 건물 안에서 대비되며, 지붕에서 처마로 흐르는 공간의 연속성을 완성했습니다."
        ]
    },
    computational: {
        tag: "WORKFLOW · CAD & BIM INTEGRATION",
        title: "비정형 곡선 형태를 정밀한 도면과 BIM 모델로 구체화하는 설계 역량",
        bullets: [
            "AutoCAD를 기반으로 비정형 곡면의 곡률 반경과 아치 비례, J자 처마의 단면 디테일을 정밀한 2D 도면으로 제어합니다.",
            "SketchUp을 통해 초기 매스 스터디 단계부터 곡선의 유려한 입체감과 빛·그림자의 변화를 빠르게 검증합니다.",
            "Revit 기반의 BIM 모델링을 결합하여 2학년 근린상업 및 복합문화시설의 공간 구조와 건축적 완성도를 높였습니다."
        ]
    }
};

function switchBriefing(type) {
    document.querySelectorAll('.r-tab').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget?.classList.add('active');

    const data = briefingData[type];
    if (!data) return;

    const display = document.getElementById('briefing-display');
    display.innerHTML = `
        <div class="briefing-box">
            <span class="briefing-tag">${data.tag}</span>
            <h4 class="briefing-heading">${data.title}</h4>
            <ul class="briefing-list">
                ${data.bullets.map(b => `<li><span class="bullet-dot">·</span> <span>${b}</span></li>`).join('')}
            </ul>
        </div>
    `;
}

// Init everything once DOM is ready
window.addEventListener('DOMContentLoaded', () => {
    initThreeViewer();
    switchBriefing('concept');
});

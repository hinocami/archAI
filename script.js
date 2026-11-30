// Architectural Portfolio Data & Logic (Heejin Park)
const projectsData = [
    {
        id: 1,
        title: "Pearlism : 진주 결정을 닮은 비정형 곡선 주택",
        category: "residential",
        year: "1학년 주택설계 스튜디오",
        tools: "AutoCAD · SketchUp",
        program: "단독주택 (거주 및 사유 공간)",
        formKeyword: "직선이 없는 유기적 비정형 곡면 매스 (Organic Freeform Curve)",
        concept: "건물 전체에서 직선과 직각을 배제하고, 자연 속에서 오랜 시간 빚어진 진주 결정처럼 모든 면이 부드럽고 연속적인 곡면으로 이어지는 주거 공간입니다. 벽과 지붕, 내부 실의 경계가 유려한 곡선을 따라 자연스럽게 전환되며 거주자의 시선과 동선에 끊김 없는 공간적 흐름을 선사합니다.",
        spatialPoints: [
            "외피와 지붕이 하나의 곡면으로 통합된 비정형 매스 구성",
            "곡벽을 따라 자연광이 부드럽게 감싸며 들어오는 내부 빛 환경 계획",
            "AutoCAD 곡률 작도와 SketchUp 3D 형태 스터디를 통한 유려한 공간 비례 구현"
        ],
        panelImage: "images/panel1.jpg",
        fallbackImage: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
        modelFile: "models/project1.glb",
        modelDesc: "직선 없이 자연 진주 결정처럼 흐르는 비정형 외피와 유기적 매스 구성을 3D로 검토할 수 있습니다."
    },
    {
        id: 2,
        title: "Arc & Ark : 아치형 외피가 둘러진 근린상업시설",
        category: "commercial",
        year: "2학년 근린상업시설 설계",
        tools: "AutoCAD · Revit · SketchUp",
        program: "근린생활시설 (카페 · 리테일 · 커뮤니티 상업 공간)",
        formKeyword: "다층 연속 아치 외피 (Multi-layered Arch Envelope)",
        concept: "건물의 각 층을 감싸는 아치형 외피가 리드미컬한 입면 질서를 형성하는 근린상업 건축입니다. 층층마다 반복되고 변주되는 아치의 곡선은 도심 가로에 부드러운 표정을 부여하며, 아치 프레임이 만들어내는 반외부 테라스와 깊은 음영을 통해 방문객을 자연스럽게 실내 상업 공간으로 이끕니다.",
        spatialPoints: [
            "전 층을 감싸는 연속 아치 외피로 가로 보행자에게 친근한 입면 리듬 형성",
            "아치와 내부 매스 사이의 완충 공간(발코니·테라스)을 활용한 개방형 상업 동선",
            "Revit BIM 모델링과 SketchUp 시각화를 결합해 층별 모듈과 외피 디테일 정교화"
        ],
        panelImage: "images/panel2.jpg",
        fallbackImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
        modelFile: "models/project2.glb",
        modelDesc: "층층마다 반복되는 아치형 외피의 입체적 깊이감과 입면 비례를 3D로 확인할 수 있습니다."
    },
    {
        id: 3,
        title: "혜류재 (惠流齋) : J자 처마로 열린 복합문화시설",
        category: "cultural",
        year: "2학년 복합문화시설 설계",
        tools: "AutoCAD · SketchUp · Revit",
        program: "복합문화시설 (전시 · 강연 · 열린 시민 휴식 공간)",
        formKeyword: "직육면체 매스와 J자 곡선 처마의 대비 (J-Curve Eave Opening)",
        concept: "상부는 단정하고 정제된 직육면체 매스를 유지하되, 건물이 땅과 만나는 하단부 처마만을 J자 곡선 형태로 부드럽게 들어 올려 개방한 복합문화시설입니다. 절제된 상부 매스와 유려하게 열려 있는 J자 처마의 극적인 대비를 통해 외부 보행 가로와 내부 문화 프로그램이 경계 없이 소통하는 열린 광장을 구현했습니다.",
        spatialPoints: [
            "단정한 직육면체 볼륨과 하단 J자 곡선 처마의 대비를 통한 상징적 입면 연출",
            "위로 부드럽게 말려 올라간 처마 하부로 도시 보행 흐름을 자연스럽게 유입",
            "저층부 열린 공공 마당과 상층부 전시·문화 공간의 입체적 동선 연계"
        ],
        panelImage: "images/panel3.jpg",
        fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        modelFile: "models/project3.glb",
        modelDesc: "정제된 직육면체 매스 하단이 J자 곡선 처마로 열리는 입체 조형을 3D로 검토할 수 있습니다."
    }
];

// --- 1. Project Modal Logic (Detailed Content + Full Panel + 3D Shortcut) ---
function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;

    const modalBody = document.getElementById('modal-content-body');
    modalBody.innerHTML = `
        <div style="margin-bottom: 1.5rem; padding-right: 2.5rem;">
            <span style="color: var(--text-muted); font-size: 0.82rem; font-weight: 600; letter-spacing: 0.8px;">${project.category.toUpperCase()} · ${project.year}</span>
            <h2 style="font-family: var(--font-heading); font-size: 1.9rem; margin: 0.4rem 0 0.6rem 0; color: var(--text-primary);">${project.title}</h2>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 1.8rem; background: var(--bg); padding: 1.3rem 1.5rem; border-radius: var(--radius-md); border: 1px solid var(--border);">
            <div><strong style="color: var(--text-primary); font-size: 0.82rem;">프로그램 (Program)</strong><br><span style="color: var(--text-secondary); font-size: 0.9rem;">${project.program}</span></div>
            <div><strong style="color: var(--text-primary); font-size: 0.82rem;">사용 툴 (Tools)</strong><br><span style="color: var(--text-secondary); font-size: 0.9rem;">${project.tools}</span></div>
            <div style="grid-column: 1 / -1;"><strong style="color: var(--text-primary); font-size: 0.82rem;">핵심 조형 언어 (Form Concept)</strong><br><span style="color: var(--text-secondary); font-size: 0.9rem;">${project.formKeyword}</span></div>
        </div>

        <div style="margin-bottom: 1.8rem;">
            <h4 style="margin-bottom: 0.5rem; color: var(--text-primary); font-size: 0.96rem;">설계 개념 (Design Statement)</h4>
            <p style="color: var(--text-secondary); line-height: 1.85; font-size: 0.95rem; margin-bottom: 1.1rem;">${project.concept}</p>
            <ul style="list-style: none; padding: 1rem 1.2rem; background: var(--bg); border-radius: var(--radius-sm); border: 1px solid var(--border); display: flex; flex-direction: column; gap: 0.5rem;">
                ${project.spatialPoints.map(pt => `<li style="font-size: 0.88rem; color: var(--text-secondary); display: flex; gap: 0.5rem;"><strong style="color: var(--text-primary);">·</strong><span>${pt}</span></li>`).join('')}
            </ul>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.8rem;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h4 style="color: var(--text-primary); font-size: 0.96rem;">설계 판넬 전체 보기 (Full Presentation Panel)</h4>
                <span style="font-size: 0.78rem; color: var(--text-muted);">다이어그램 · 도면 · 투시도 통합 판넬</span>
            </div>
            <div style="background: var(--bg); padding: 0.8rem; border-radius: var(--radius-md); border: 1px solid var(--border);">
                <img src="${project.panelImage}" onerror="this.src='${project.fallbackImage}'" alt="${project.title} 전체 판넬" style="width: 100%; height: auto; display: block; border-radius: 6px;" loading="lazy">
            </div>
        </div>
        
        <div style="margin-top: 2rem; display: flex; justify-content: flex-end; gap: 0.8rem; flex-wrap: wrap;">
            <a href="#viewer-section" class="btn-primary" onclick="jumpToProject3D(${project.id})">
                이 작품 3D 모델링으로 보기 ↗
            </a>
            <a href="#design-rationale" class="btn-secondary" onclick="closeProjectModal()">
                관점별 설계 해설 보기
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

function jumpToProject3D(projectId) {
    closeProjectModal();
    const btns = document.querySelectorAll('.model-select-btn');
    const targetBtn = btns[projectId - 1];
    switchProjectModel(projectId, targetBtn);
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

// --- 3. Three.js Interactive 3D Massing Viewer ---
let scene, camera, renderer, controls, massGroup;
let isWireframe = false;
let isRotating = false;
const gltfLoader = new THREE.GLTFLoader();

function initThreeViewer() {
    const container = document.getElementById('three-canvas-wrap');
    if (!container) return;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf1f1ef);

    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(22, 16, 26);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.02;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.65);
    dirLight.position.set(20, 40, 20);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const dirLight2 = new THREE.DirectionalLight(0xd4d4d8, 0.35);
    dirLight2.position.set(-20, 15, -20);
    scene.add(dirLight2);

    const gridHelper = new THREE.GridHelper(48, 48, 0xa1a1aa, 0xe4e4e7);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    window.addEventListener('resize', () => {
        if (!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    function animate() {
        requestAnimationFrame(animate);
        if (isRotating && massGroup) {
            massGroup.rotation.y += 0.004;
        }
        controls.update();
        renderer.render(scene, camera);
    }
    animate();

    document.getElementById('btn-mode-wire').addEventListener('click', function() {
        isWireframe = !isWireframe;
        this.classList.toggle('active', isWireframe);
        if (massGroup) {
            massGroup.traverse(child => {
                if (child.isMesh && child.material) {
                    child.material.wireframe = isWireframe;
                }
            });
        }
    });

    document.getElementById('btn-mode-rotate').addEventListener('click', function() {
        isRotating = !isRotating;
        this.classList.toggle('active', isRotating);
        this.innerText = isRotating ? 'Auto Rotate OFF' : 'Auto Rotate ON';
    });

    document.getElementById('btn-mode-reset').addEventListener('click', function() {
        camera.position.set(22, 16, 26);
        controls.target.set(0, 4.5, 0);
        if (massGroup) massGroup.rotation.y = 0;
    });

    // Load Project 1 by default
    switchProjectModel(1, document.querySelector('.model-select-btn'));
}

// Build fallback conceptual 3D mass tailored to each of the 3 projects
function buildConceptualFallback(projectId) {
    if (massGroup) scene.remove(massGroup);
    massGroup = new THREE.Group();

    const whiteClay = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.35,
        metalness: 0.05,
        wireframe: isWireframe
    });
    const stoneGray = new THREE.MeshStandardMaterial({
        color: 0xd4d4d8,
        roughness: 0.45,
        metalness: 0.08,
        wireframe: isWireframe
    });
    stoneGray.side = THREE.DoubleSide;

    if (projectId === 1) {
        // Project 1: Pearlism (Organic Freeform Pearl-like Mass)
        const geo1 = new THREE.SphereGeometry(5.2, 48, 48);
        geo1.scale(1.35, 0.72, 1.05);
        const m1 = new THREE.Mesh(geo1, whiteClay);
        m1.position.set(-1.5, 3.2, 0);
        massGroup.add(m1);

        const geo2 = new THREE.SphereGeometry(3.8, 48, 48);
        geo2.scale(1.15, 0.85, 1.25);
        const m2 = new THREE.Mesh(geo2, stoneGray);
        m2.position.set(3.8, 2.8, 1.8);
        massGroup.add(m2);
    } else if (projectId === 2) {
        // Project 2: Arc & Ark (Multi-layered Arch Envelope)
        const core = new THREE.Mesh(new THREE.BoxGeometry(11, 10.5, 8), stoneGray);
        core.position.set(0, 5.25, 0);
        massGroup.add(core);

        for (let floor = 0; floor < 3; floor++) {
            for (let i = -1; i <= 1; i++) {
                const arch = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.22, 14, 40, Math.PI), whiteClay);
                arch.position.set(i * 3.5, 1.8 + floor * 3.4, 4.35);
                massGroup.add(arch);
            }
        }
    } else {
        // Project 3: 혜류재 (Rectilinear Mass + J-Curve Open Eave at Bottom)
        const upperMass = new THREE.Mesh(new THREE.BoxGeometry(12, 6.8, 9), whiteClay);
        upperMass.position.set(0, 6.8, 0);
        massGroup.add(upperMass);

        // J-curve eave sweeping open at the front-bottom
        const curvePoints = [
            new THREE.Vector3(-6, 3.4, 4.5),
            new THREE.Vector3(-2, 3.4, 5.5),
            new THREE.Vector3(2.5, 4.6, 6.2),
            new THREE.Vector3(5.8, 6.4, 5.8)
        ];
        const curve = new THREE.CatmullRomCurve3(curvePoints);
        const tubeGeo = new THREE.TubeGeometry(curve, 40, 0.35, 16, false);
        const jEave = new THREE.Mesh(tubeGeo, stoneGray);
        massGroup.add(jEave);

        const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(12, 3.4, 7.2), stoneGray);
        basePlinth.position.set(0, 1.7, -0.9);
        massGroup.add(basePlinth);
    }

    scene.add(massGroup);
    camera.position.set(22, 16, 26);
    controls.target.set(0, 4.5, 0);
}

function switchProjectModel(projectId, btnEl) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project) return;

    document.querySelectorAll('.model-select-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    document.getElementById('anno-tag').innerText = `PROJECT 0${project.id} · 3D MODEL`;
    document.getElementById('anno-title').innerText = project.title;
    document.getElementById('anno-desc').innerText = project.modelDesc;
    document.getElementById('spec-file-path').innerText = project.modelFile;
    document.getElementById('spec-tools').innerText = project.tools;

    // Try loading student's actual .glb file; fallback to conceptual study mass if not uploaded yet
    gltfLoader.load(
        project.modelFile,
        function (gltf) {
            applyLoadedModel(gltf.scene, project.title, project.modelDesc);
        },
        undefined,
        function () {
            buildConceptualFallback(projectId);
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
            applyLoadedModel(gltf.scene, file.name, "업로드한 실제 3D 모델이 뷰어에 적용되었습니다. 마우스 드래그로 회전하고 스크롤로 확대하여 형태를 살펴보세요.");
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

function applyLoadedModel(modelScene, modelName, description) {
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

    camera.position.set(22, 16, 26);
    controls.target.set(0, 5.5, 0);

    document.getElementById('anno-title').innerText = modelName;
    if (description) {
        document.getElementById('anno-desc').innerText = description;
    }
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
            "2학년 복합문화시설 '혜류재(惠流齋)'는 단정한 네모 반듯한 매스를 기본으로 하되, 땅과 맞닿는 하단 처마만을 J자 곡선 형태로 말아 올린 조형이 핵심입니다.",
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

function switchBriefing(type, btnEl) {
    document.querySelectorAll('.r-tab').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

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
    switchBriefing('concept', document.querySelector('.r-tab'));
});

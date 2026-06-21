// Metro Mate Application Logic - 9 Lines & BFS Pathfinder Static Version

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // Embedded Datasets (All 9 Major Seoul Metro Lines)
    // -------------------------------------------------------------
    const lines = [
        {
            line_id: 1,
            line_name: "1호선",
            color: "#0052a4", // Indigo Blue
            stations: [
                { station_id: 101, station_name: "신도림", sequence: 1 },
                { station_id: 102, station_name: "용산", sequence: 2 },
                { station_id: 103, station_name: "서울역", sequence: 3 },
                { station_id: 104, station_name: "시청", sequence: 4 },
                { station_id: 105, station_name: "종로3가", sequence: 5 },
                { station_id: 106, station_name: "동대문", sequence: 6 },
                { station_id: 107, station_name: "동묘앞", sequence: 7 },
                { station_id: 108, station_name: "청량리", sequence: 8 }
            ]
        },
        {
            line_id: 2,
            line_name: "2호선",
            color: "#00b140", // Green
            stations: [
                { station_id: 104, station_name: "시청", sequence: 1 },
                { station_id: 202, station_name: "을지로그입구", sequence: 2 },
                { station_id: 203, station_name: "을지로3가", sequence: 3 },
                { station_id: 204, station_name: "왕십리", sequence: 4 },
                { station_id: 205, station_name: "건대입구", sequence: 5 },
                { station_id: 206, station_name: "잠실", sequence: 6 },
                { station_id: 207, station_name: "종합운동장", sequence: 7 },
                { station_id: 208, station_name: "삼성", sequence: 8 },
                { station_id: 209, station_name: "선릉", sequence: 9 },
                { station_id: 210, station_name: "역삼", sequence: 10 },
                { station_id: 211, station_name: "강남", sequence: 11 },
                { station_id: 212, station_name: "사당", sequence: 12 },
                { station_id: 213, station_name: "대림", sequence: 13 },
                { station_id: 101, station_name: "신도림", sequence: 14 },
                { station_id: 215, station_name: "신촌", sequence: 15 },
                { station_id: 216, station_name: "홍대입구", sequence: 16 }
            ]
        },
        {
            line_id: 3,
            line_name: "3호선",
            color: "#ef7c1c", // Orange
            stations: [
                { station_id: 301, station_name: "대화", sequence: 1 },
                { station_id: 302, station_name: "연신내", sequence: 2 },
                { station_id: 105, station_name: "종로3가", sequence: 3 },
                { station_id: 203, station_name: "을지로3가", sequence: 4 },
                { station_id: 305, station_name: "Chungmuro", sequence: 5 }, // Chungmuro
                { station_id: 306, station_name: "충무로", sequence: 6 }, // Add Korean spelling too
                { station_id: 307, station_name: "약수", sequence: 7 },
                { station_id: 308, station_name: "고속터미널", sequence: 8 },
                { station_id: 309, station_name: "신사", sequence: 9 },
                { station_id: 310, station_name: "압구정", sequence: 10 },
                { station_id: 311, station_name: "양재", sequence: 11 }
            ]
        },
        {
            line_id: 4,
            line_name: "4호선",
            color: "#00a2d1", // Light Blue
            stations: [
                { station_id: 401, station_name: "노원", sequence: 1 },
                { station_id: 402, station_name: "혜화", sequence: 2 },
                { station_id: 106, station_name: "동대문", sequence: 3 },
                { station_id: 404, station_name: "동대문역사문화공원", sequence: 4 },
                { station_id: 306, station_name: "충무로", sequence: 5 },
                { station_id: 406, station_name: "명동", sequence: 6 },
                { station_id: 407, station_name: "회현", sequence: 7 },
                { station_id: 103, station_name: "서울역", sequence: 8 },
                { station_id: 409, station_name: "삼각지", sequence: 9 },
                { station_id: 410, station_name: "이촌", sequence: 10 },
                { station_id: 411, station_name: "이수", sequence: 11 },
                { station_id: 212, station_name: "사당", sequence: 12 }
            ]
        },
        {
            line_id: 5,
            line_name: "5호선",
            color: "#996cac", // Purple
            stations: [
                { station_id: 501, station_name: "김포공항", sequence: 1 },
                { station_id: 502, station_name: "여의도", sequence: 2 },
                { station_id: 503, station_name: "공덕", sequence: 3 },
                { station_id: 504, station_name: "충정로", sequence: 4 },
                { station_id: 505, station_name: "광화문", sequence: 5 },
                { station_id: 105, station_name: "종로3가", sequence: 6 },
                { station_id: 507, station_name: "을지로4가", sequence: 7 },
                { station_id: 404, station_name: "동대문역사문화공원", sequence: 8 },
                { station_id: 204, station_name: "왕십리", sequence: 9 },
                { station_id: 510, station_name: "군자", sequence: 10 },
                { station_id: 511, station_name: "천호", sequence: 11 }
            ]
        },
        {
            line_id: 6,
            line_name: "6호선",
            color: "#cd7c2f", // Brown
            stations: [
                { station_id: 601, station_name: "응암", sequence: 1 },
                { station_id: 602, station_name: "디지털미디어시티", sequence: 2 },
                { station_id: 603, station_name: "합정", sequence: 3 },
                { station_id: 503, station_name: "공덕", sequence: 4 },
                { station_id: 307, station_name: "약수", sequence: 5 },
                { station_id: 107, station_name: "동묘앞", sequence: 6 },
                { station_id: 607, station_name: "신당", sequence: 7 },
                { station_id: 608, station_name: "태릉입구", sequence: 8 }
            ]
        },
        {
            line_id: 7,
            line_name: "7호선",
            color: "#707a23", // Olive Green
            stations: [
                { station_id: 401, station_name: "노원", sequence: 1 },
                { station_id: 608, station_name: "태릉입구", sequence: 2 },
                { station_id: 510, station_name: "군자", sequence: 3 },
                { station_id: 205, station_name: "건대입구", sequence: 4 },
                { station_id: 705, station_name: "청담", sequence: 5 },
                { station_id: 706, station_name: "강남구청", sequence: 6 },
                { station_id: 308, station_name: "고속터미널", sequence: 7 },
                { station_id: 411, station_name: "이수", sequence: 8 },
                { station_id: 213, station_name: "대림", sequence: 9 },
                { station_id: 710, station_name: "가산디지털단지", sequence: 10 },
                { station_id: 711, station_name: "온수", sequence: 11 }
            ]
        },
        {
            line_id: 8,
            line_name: "8호선",
            color: "#e6186c", // Pink
            stations: [
                { station_id: 801, station_name: "암사", sequence: 1 },
                { station_id: 511, station_name: "천호", sequence: 2 },
                { station_id: 206, station_name: "잠실", sequence: 3 },
                { station_id: 804, station_name: "석촌", sequence: 4 },
                { station_id: 805, station_name: "가락시장", sequence: 5 },
                { station_id: 806, station_name: "복정", sequence: 6 },
                { station_id: 807, station_name: "모란", sequence: 7 }
            ]
        },
        {
            line_id: 9,
            line_name: "9호선",
            color: "#bb9e3e", // Gold
            stations: [
                { station_id: 501, station_name: "김포공항", sequence: 1 },
                { station_id: 902, station_name: "당산", sequence: 2 },
                { station_id: 502, station_name: "여의도", sequence: 3 },
                { station_id: 904, station_name: "노량진", sequence: 4 },
                { station_id: 308, station_name: "고속터미널", sequence: 5 },
                { station_id: 906, station_name: "신논현", sequence: 6 },
                { station_id: 207, station_name: "종합운동장", sequence: 7 },
                { station_id: 908, station_name: "올림픽공원", sequence: 8 }
            ]
        }
    ];

    const transfersData = [
        // Seoul Station
        { station_name: "서울역", from_line_id: 1, to_line_id: 4, recommended_car: 2, recommended_door: 3 },
        { station_name: "서울역", from_line_id: 4, to_line_id: 1, recommended_car: 9, recommended_door: 2 },
        // City Hall
        { station_name: "시청", from_line_id: 1, to_line_id: 2, recommended_car: 5, recommended_door: 4 },
        { station_name: "시청", from_line_id: 2, to_line_id: 1, recommended_car: 10, recommended_door: 1 },
        // Jongno 3-ga
        { station_name: "종로3가", from_line_id: 1, to_line_id: 3, recommended_car: 4, recommended_door: 2 },
        { station_name: "종로3가", from_line_id: 3, to_line_id: 1, recommended_car: 7, recommended_door: 1 },
        { station_name: "종로3가", from_line_id: 3, to_line_id: 5, recommended_car: 5, recommended_door: 3 },
        { station_name: "종로3가", from_line_id: 5, to_line_id: 3, recommended_car: 2, recommended_door: 4 },
        { station_name: "종로3가", from_line_id: 1, to_line_id: 5, recommended_car: 8, recommended_door: 4 },
        { station_name: "종로3가", from_line_id: 5, to_line_id: 1, recommended_car: 3, recommended_door: 2 },
        // Dongdaemun
        { station_name: "동대문", from_line_id: 1, to_line_id: 4, recommended_car: 6, recommended_door: 3 },
        { station_name: "동대문", from_line_id: 4, to_line_id: 1, recommended_car: 5, recommended_door: 2 },
        // Sindorim
        { station_name: "신도림", from_line_id: 1, to_line_id: 2, recommended_car: 4, recommended_door: 1 },
        { station_name: "신도림", from_line_id: 2, to_line_id: 1, recommended_car: 8, recommended_door: 3 },
        // Daelim
        { station_name: "대림", from_line_id: 2, to_line_id: 7, recommended_car: 2, recommended_door: 3 },
        { station_name: "대림", from_line_id: 7, to_line_id: 2, recommended_car: 8, recommended_door: 1 },
        // Isu
        { station_name: "이수", from_line_id: 4, to_line_id: 7, recommended_car: 3, recommended_door: 1 },
        { station_name: "이수", from_line_id: 7, to_line_id: 4, recommended_car: 6, recommended_door: 3 },
        // Sadang
        { station_name: "사당", from_line_id: 2, to_line_id: 4, recommended_car: 7, recommended_door: 4 },
        { station_name: "사당", from_line_id: 4, to_line_id: 2, recommended_car: 5, recommended_door: 2 },
        // Dongdaemun History & Culture Park
        { station_name: "동대문역사문화공원", from_line_id: 2, to_line_id: 4, recommended_car: 10, recommended_door: 3 },
        { station_name: "동대문역사문화공원", from_line_id: 4, to_line_id: 2, recommended_car: 1, recommended_door: 4 },
        { station_name: "동대문역사문화공원", from_line_id: 4, to_line_id: 5, recommended_car: 3, recommended_door: 1 },
        { station_name: "동대문역사문화공원", from_line_id: 5, to_line_id: 4, recommended_car: 8, recommended_door: 2 },
        { station_name: "동대문역사문화공원", from_line_id: 2, to_line_id: 5, recommended_car: 3, recommended_door: 3 },
        { station_name: "동대문역사문화공원", from_line_id: 5, to_line_id: 2, recommended_car: 7, recommended_door: 4 },
        // Express Bus Terminal
        { station_name: "고속터미널", from_line_id: 3, to_line_id: 7, recommended_car: 5, recommended_door: 1 },
        { station_name: "고속터미널", from_line_id: 7, to_line_id: 3, recommended_car: 2, recommended_door: 4 },
        { station_name: "고속터미널", from_line_id: 7, to_line_id: 9, recommended_car: 8, recommended_door: 2 },
        { station_name: "고속터미널", from_line_id: 9, to_line_id: 7, recommended_car: 4, recommended_door: 3 },
        { station_name: "고속터미널", from_line_id: 3, to_line_id: 9, recommended_car: 10, recommended_door: 2 },
        { station_name: "고속터미널", from_line_id: 9, to_line_id: 3, recommended_car: 1, recommended_door: 1 },
        // Gongdeok
        { station_name: "공덕", from_line_id: 5, to_line_id: 6, recommended_car: 3, recommended_door: 4 },
        { station_name: "공덕", from_line_id: 6, to_line_id: 5, recommended_car: 7, recommended_door: 2 },
        // Konkuk Univ
        { station_name: "건대입구", from_line_id: 2, to_line_id: 7, recommended_car: 4, recommended_door: 4 },
        { station_name: "건대입구", from_line_id: 7, to_line_id: 2, recommended_car: 5, recommended_door: 1 },
        // Gimpo Airport
        { station_name: "김포공항", from_line_id: 5, to_line_id: 9, recommended_car: 1, recommended_door: 1 },
        { station_name: "김포공항", from_line_id: 9, to_line_id: 5, recommended_car: 10, recommended_door: 4 },
        // Dangsan
        { station_name: "당산", from_line_id: 2, to_line_id: 9, recommended_car: 2, recommended_door: 2 },
        { station_name: "당산", from_line_id: 9, to_line_id: 2, recommended_car: 9, recommended_door: 1 },
        // Yeouido
        { station_name: "여의도", from_line_id: 5, to_line_id: 9, recommended_car: 3, recommended_door: 3 },
        { station_name: "여의도", from_line_id: 9, to_line_id: 5, recommended_car: 7, recommended_door: 1 },
        // Jamsil
        { station_name: "잠실", from_line_id: 2, to_line_id: 8, recommended_car: 10, recommended_door: 4 },
        { station_name: "잠실", from_line_id: 8, to_line_id: 2, recommended_car: 1, recommended_door: 1 }
    ];

    const exitsData = [
        // Sadang Line 2 exits
        { station_name: "사당", line_id: 2, exit_no: "1번", recommended_car: 2, recommended_door: 1 },
        { station_name: "사당", line_id: 2, exit_no: "2번", recommended_car: 3, recommended_door: 2 },
        { station_name: "사당", line_id: 2, exit_no: "3번", recommended_car: 4, recommended_door: 3 },
        { station_name: "사당", line_id: 2, exit_no: "4번", recommended_car: 10, recommended_door: 4 },
        // Sadang Line 4 exits
        { station_name: "사당", line_id: 4, exit_no: "7번", recommended_car: 1, recommended_door: 1 },
        { station_name: "사당", line_id: 4, exit_no: "8번", recommended_car: 3, recommended_door: 4 },
        { station_name: "사당", line_id: 4, exit_no: "9번", recommended_car: 5, recommended_door: 2 },
        // Gangnam exits (Line 2)
        { station_name: "강남", line_id: 2, exit_no: "10번", recommended_car: 5, recommended_door: 1 },
        { station_name: "강남", line_id: 2, exit_no: "11번", recommended_car: 6, recommended_door: 2 },
        { station_name: "강남", line_id: 2, exit_no: "12번", recommended_car: 8, recommended_door: 4 },
        { station_name: "강남", line_id: 2, exit_no: "1번", recommended_car: 1, recommended_door: 3 },
        // Seoul Station exits (Line 4)
        { station_name: "서울역", line_id: 4, exit_no: "1번", recommended_car: 10, recommended_door: 4 },
        { station_name: "서울역", line_id: 4, exit_no: "2번", recommended_car: 8, recommended_door: 2 },
        { station_name: "서울역", line_id: 4, exit_no: "9번", recommended_car: 3, recommended_door: 3 }
    ];

    // -------------------------------------------------------------
    // Helper: Dynamic Theme coloring & Hex Converter
    // -------------------------------------------------------------
    function hexToRgba(hex, alpha = 1) {
        hex = hex.replace('#', '');
        let r = parseInt(hex.substring(0, 2), 16);
        let g = parseInt(hex.substring(2, 4), 16);
        let b = parseInt(hex.substring(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function applyActiveLineTheme(line) {
        if (!line) return;
        document.documentElement.style.setProperty('--primary', line.color);
        document.documentElement.style.setProperty('--primary-glow', hexToRgba(line.color, 0.4));
        
        // Add dynamic border color to search hero panel
        const heroPanel = document.querySelector('.hero-panel');
        if (heroPanel) {
            heroPanel.style.borderLeftColor = line.color;
        }
    }

    // -------------------------------------------------------------
    // Helper: Deterministic Hash function
    // -------------------------------------------------------------
    function getHashCode(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash);
    }

    function getBaseCongestion(trainNo, carNo) {
        let val = getHashCode(`${trainNo}-${carNo}`) % 100;
        const currentHour = new Date().getHours();
        if ([8, 9, 18, 19].includes(currentHour)) {
            val = Math.min(100, val + 25);
        } else {
            val = Math.max(10, val - 15);
        }
        return val;
    }

    function getCongestionLabel(score) {
        if (score >= 80) return "매우 혼잡";
        else if (score >= 55) return "혼잡";
        else if (score >= 30) return "보통";
        else return "여유";
    }

    function getBaseCoolingScore(trainNo, carNo) {
        return (getHashCode(`${trainNo}-${carNo}-cooling`) % 40) + 60;
    }

    // -------------------------------------------------------------
    // State
    // -------------------------------------------------------------
    let selectedLineId = null;
    let selectedStationId = null;
    
    // -------------------------------------------------------------
    // Elements
    // -------------------------------------------------------------
    const selectLine = document.getElementById('select-line');
    const selectStation = document.getElementById('select-station');
    const inputTrainNo = document.getElementById('input-train-no');
    const btnRefreshTrain = document.getElementById('btn-refresh-train');
    
    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    // Congestion elements
    const congestionEmpty = document.getElementById('congestion-empty');
    const congestionVisualCard = document.getElementById('congestion-visual-card');
    const congestionTrainBadge = document.getElementById('congestion-train-badge');
    const congestionCars = document.getElementById('congestion-cars');
    const congestionRecommendation = document.getElementById('congestion-recommendation');
    
    // Cooling elements
    const coolingEmpty = document.getElementById('cooling-empty');
    const coolingVisualCard = document.getElementById('cooling-visual-card');
    const coolestCarDisplay = document.getElementById('coolest-car-display');
    const coolestTempDisplay = document.getElementById('coolest-temp-display');
    const coolingRanks = document.getElementById('cooling-ranks');
    const coolingCarsVisual = document.getElementById('cooling-cars-visual');
    
    // Transfer elements
    const transferFromInput = document.getElementById('transfer-from');
    const transferToInput = document.getElementById('transfer-to');
    const btnFindTransfer = document.getElementById('btn-find-transfer');
    const transferStationsList = document.getElementById('transfer-stations-list');
    const transferResult = document.getElementById('transfer-result');
    const routeStart = document.getElementById('route-start');
    const routeTransferStation = document.getElementById('route-transfer-station');
    const routeEnd = document.getElementById('route-end');
    const transferCarNum = document.getElementById('transfer-car-num');
    const transferDoorNum = document.getElementById('transfer-door-num');
    const transferDesc = document.getElementById('transfer-desc');
    const transferMarkerCar = document.getElementById('transfer-marker-car');
    
    // Exit elements
    const exitSelectStation = document.getElementById('exit-select-station');
    const exitSelectLine = document.getElementById('exit-select-line');
    const exitSelectNo = document.getElementById('exit-select-no');
    const exitResult = document.getElementById('exit-result');
    const exitCarNum = document.getElementById('exit-car-num');
    const exitDoorNum = document.getElementById('exit-door-num');
    const exitDesc = document.getElementById('exit-desc');
    
    // Report elements
    const formReport = document.getElementById('form-report');
    const reportLine = document.getElementById('report-line');
    const reportStation = document.getElementById('report-station');
    const reportTrainNo = document.getElementById('report-train-no');
    const reportCar = document.getElementById('report-car');
    const reportComment = document.getElementById('report-comment');
    
    // Toast container
    const toastContainer = document.getElementById('toast-container');

    // -------------------------------------------------------------
    // LocalStorage Helper APIs
    // -------------------------------------------------------------
    function getLocalReports() {
        return JSON.parse(localStorage.getItem('metro_mate_reports') || '[]');
    }

    function saveLocalReports(reports) {
        localStorage.setItem('metro_mate_reports', JSON.stringify(reports));
    }

    // Initialize UI Dropdowns & Pre-select Line 2 Gangnam on load
    function initSubwayData() {
        selectLine.innerHTML = '<option value="">노선을 선택하세요</option>';
        reportLine.innerHTML = '<option value="">노선 선택</option>';
        exitSelectStation.innerHTML = '<option value="">역을 선택하세요</option>';
        
        const uniqueStations = new Map();
        
        // Sort lines by line_id ascending to display numerically
        const sortedLines = [...lines].sort((a,b) => a.line_id - b.line_id);
        
        sortedLines.forEach(line => {
            const opt1 = document.createElement('option');
            opt1.value = line.line_id;
            opt1.text = line.line_name;
            selectLine.appendChild(opt1);
            
            const opt2 = opt1.cloneNode(true);
            reportLine.appendChild(opt2);
            
            line.stations.forEach(station => {
                // Get line name tag for unique key to sort stations alphabetically
                uniqueStations.set(station.station_name, station.station_id);
            });
        });
        
        // Sort unique stations alphabetically for clean selector display
        const sortedStationNames = Array.from(uniqueStations.keys()).sort();
        
        transferStationsList.innerHTML = '';
        sortedStationNames.forEach(name => {
            const id = uniqueStations.get(name);
            const opt = document.createElement('option');
            opt.value = name;
            transferStationsList.appendChild(opt);
            
            const optExit = document.createElement('option');
            optExit.value = id;
            optExit.text = name;
            exitSelectStation.appendChild(optExit);
        });

        // AUTO-SELECT Line 2, Station 강남 (ID: 1) on startup!
        selectLine.value = "2";
        selectedLineId = "2";
        
        // Populate station dropdown for Line 2
        selectStation.innerHTML = '<option value="">역을 선택하세요</option>';
        const line2 = lines.find(l => l.line_id == 2);
        if (line2) {
            line2.stations.forEach(station => {
                const opt = document.createElement('option');
                opt.value = station.station_id;
                opt.text = station.station_name;
                selectStation.appendChild(opt);
            });
            selectStation.disabled = false;
            
            // Set station Gangnam
            selectStation.value = "1";
            selectedStationId = "1";
            
            // Apply line theme
            applyActiveLineTheme(line2);
            
            // Update UI right away
            updateDashboardData();
        }
    }

    initSubwayData();

    // -------------------------------------------------------------
    // Core Selection Controls Logic
    // -------------------------------------------------------------
    selectLine.addEventListener('change', () => {
        selectedLineId = selectLine.value;
        selectStation.innerHTML = '<option value="">역을 선택하세요</option>';
        selectStation.disabled = true;
        
        if (selectedLineId) {
            const line = lines.find(l => l.line_id == selectedLineId);
            if (line) {
                applyActiveLineTheme(line);
                line.stations.forEach(station => {
                    const opt = document.createElement('option');
                    opt.value = station.station_id;
                    opt.text = station.station_name;
                    selectStation.appendChild(opt);
                });
                selectStation.disabled = false;
            }
        }
        updateDashboardData();
    });
    
    selectStation.addEventListener('change', () => {
        selectedStationId = selectStation.value;
        updateDashboardData();
    });
    
    inputTrainNo.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            updateDashboardData();
        }
    });
    
    btnRefreshTrain.addEventListener('click', () => {
        updateDashboardData();
    });

    // -------------------------------------------------------------
    // Dashboard Data Calculation and Rendering
    // -------------------------------------------------------------
    function updateDashboardData() {
        if (!selectedLineId || !selectedStationId) {
            congestionEmpty.classList.remove('hidden');
            congestionVisualCard.classList.add('hidden');
            
            coolingEmpty.classList.remove('hidden');
            coolingVisualCard.classList.add('hidden');
            return;
        }
        
        const trainNo = inputTrainNo.value.trim() || '2042';
        const activeTab = document.querySelector('.tab-btn.active').dataset.tab;
        
        if (activeTab === 'tab-congestion' || activeTab === 'tab-report') {
            calculateAndRenderCongestion(selectedLineId, selectedStationId, trainNo);
        }
        if (activeTab === 'tab-cooling') {
            calculateAndRenderCooling(selectedLineId, selectedStationId, trainNo);
        }
    }
    
    function calculateAndRenderCongestion(lineId, stationId, trainNo) {
        congestionEmpty.classList.add('hidden');
        congestionVisualCard.classList.remove('hidden');
        
        // 2호선, 1호선, 3호선, 4호선, 5호선, 6호선, 8호선, 9호선은 10량 / 7호선은 8량
        const numCars = (lineId == 7) ? 8 : 10;
        
        const reports = getLocalReports();
        const thirtyMins = 30 * 60 * 1000;
        const now = Date.now();
        
        const recentReports = reports.filter(r => 
            r.line_id == lineId &&
            r.station_id == stationId &&
            r.train_no === trainNo &&
            (now - new Date(r.timestamp).getTime()) < thirtyMins
        );
        
        const reportMap = {};
        recentReports.forEach(r => {
            if (!reportMap[r.car_no]) reportMap[r.car_no] = [];
            reportMap[r.car_no].push(r.report_type);
        });
        
        const carData = [];
        for (let car = 1; car <= numCars; car++) {
            let baseScore = getBaseCongestion(trainNo, car);
            
            if (reportMap[car]) {
                reportMap[car].forEach(rtype => {
                    if (rtype === 'congestion_crowded') baseScore = Math.min(100, baseScore + 25);
                    else if (rtype === 'congestion_relaxed') baseScore = Math.max(0, baseScore - 25);
                });
            }
            
            carData.push({
                car_no: car,
                score: baseScore,
                label: getCongestionLabel(baseScore)
            });
        }
        
        const lineName = lines.find(l => l.line_id == lineId)?.line_name || '';
        congestionTrainBadge.innerText = `${lineName} #${trainNo} 열차`;
        
        let leastCrowdedCar = carData[0];
        carData.forEach(car => {
            if (car.score < leastCrowdedCar.score) leastCrowdedCar = car;
        });
        
        const optimalCars = carData.filter(car => car.score === leastCrowdedCar.score).map(car => car.car_no);
        congestionRecommendation.innerHTML = `현재 가장 여유로운 칸은 <strong>${optimalCars.join(', ')}호차</strong>입니다.`;
        
        congestionCars.innerHTML = '';
        carData.forEach(car => {
            const carNode = document.createElement('div');
            carNode.className = 'train-car-node';
            
            if (car.label === '매우 혼잡') carNode.classList.add('status-very-crowded');
            else if (car.label === '혼잡') carNode.classList.add('status-crowded');
            else if (car.label === '보통') carNode.classList.add('status-normal');
            else carNode.classList.add('status-relaxed');
            
            if (optimalCars.includes(car.car_no)) {
                carNode.classList.add('rec-active');
            }
            
            carNode.innerHTML = `
                <div class="car-num">${car.car_no}호차</div>
                <div class="car-label">${car.label}</div>
            `;
            carNode.title = `혼잡 점수: ${car.score}/100`;
            congestionCars.appendChild(carNode);
        });
    }
    
    function calculateAndRenderCooling(lineId, stationId, trainNo) {
        coolingEmpty.classList.add('hidden');
        coolingVisualCard.classList.remove('hidden');
        
        const numCars = (lineId == 7) ? 8 : 10;
        
        const reports = getLocalReports();
        const thirtyMins = 30 * 60 * 1000;
        const now = Date.now();
        
        const recentReports = reports.filter(r => 
            r.line_id == lineId &&
            r.train_no === trainNo &&
            (now - new Date(r.timestamp).getTime()) < thirtyMins
        );
        
        const reportMap = {};
        recentReports.forEach(r => {
            if (!reportMap[r.car_no]) reportMap[r.car_no] = [];
            reportMap[r.car_no].push(r.report_type);
        });
        
        const carData = [];
        for (let car = 1; car <= numCars; car++) {
            let score = getBaseCoolingScore(trainNo, car);
            
            if (reportMap[car]) {
                reportMap[car].forEach(rtype => {
                    if (rtype === 'cooling_very_cool') score = Math.min(100, score + 15);
                    else if (rtype === 'cooling_weak') score = Math.max(0, score - 25);
                });
            }
            
            const temp = Math.round((26.0 - (score / 100.0) * 8.0) * 10) / 10;
            
            carData.push({
                car_no: car,
                score: score,
                temperature: temp
            });
        }
        
        const sortedCars = [...carData].sort((a, b) => b.score - a.score);
        const coolestCar = sortedCars[0].car_no;
        
        coolestCarDisplay.innerText = `${coolestCar}호차`;
        coolestTempDisplay.innerText = `${sortedCars[0].temperature}°C`;
        
        coolingRanks.innerHTML = '';
        sortedCars.forEach((car, index) => {
            const rankItem = document.createElement('div');
            rankItem.className = 'rank-item';
            rankItem.innerHTML = `
                <div style="display: flex; align-items: center; gap: 12px;">
                    <span class="rank-num-badge">${index + 1}</span>
                    <span class="rank-car">${car.car_no}호차</span>
                </div>
                <span class="rank-temp">${car.temperature}°C</span>
            `;
            coolingRanks.appendChild(rankItem);
        });
        
        const sequentialCars = [...carData].sort((a, b) => a.car_no - b.car_no);
        coolingCarsVisual.innerHTML = '';
        sequentialCars.forEach(car => {
            const carNode = document.createElement('div');
            carNode.className = 'train-car-node';
            
            let tempClass = 'status-relaxed'; // cool
            let fanSpeedClass = 'fan-fast';
            
            if (car.temperature > 23.5) {
                tempClass = 'status-crowded'; // warm
                fanSpeedClass = 'fan-slow';
            } else if (car.temperature > 21.5) {
                tempClass = 'status-normal'; // normal
                fanSpeedClass = '';
            }
            
            carNode.classList.add(tempClass);
            if (car.car_no === coolestCar) {
                carNode.classList.add('rec-active');
            }
            
            carNode.innerHTML = `
                <div class="car-num" style="font-size: 10px;">${car.car_no}호차</div>
                <i class="fa-solid fa-spinner fan-icon ${fanSpeedClass}"></i>
            `;
            carNode.title = `설정 온도: ${car.temperature}°C`;
            coolingCarsVisual.appendChild(carNode);
        });
    }

    // -------------------------------------------------------------
    // BFS Pathfinder Logic (Supporting multi-stage transfers)
    // -------------------------------------------------------------
    function findSubwayRoute(fromName, toName) {
        if (fromName === toName) {
            return { direct: true, path: [fromName] };
        }
        
        let queue = [ [fromName, []] ]; // Each queue item is: [currentStationName, pathOfEdges]
        let visited = new Set([fromName]);
        
        while (queue.length > 0) {
            let [currentStation, path] = queue.shift();
            
            if (currentStation === toName) {
                return { direct: false, path: path };
            }
            
            // Find all lines containing this station name
            const currentLines = lines.filter(l => l.stations.some(s => s.station_name === currentStation));
            
            currentLines.forEach(line => {
                const stationsOnLine = line.stations;
                const currentIdx = stationsOnLine.findIndex(s => s.station_name === currentStation);
                
                // Add adjacent neighbor stations on this line (Left / Right neighbors)
                const neighbors = [];
                if (currentIdx > 0) neighbors.push(stationsOnLine[currentIdx - 1].station_name);
                if (currentIdx < stationsOnLine.length - 1) neighbors.push(stationsOnLine[currentIdx + 1].station_name);
                
                neighbors.forEach(neighbor => {
                    if (!visited.has(neighbor)) {
                        visited.add(neighbor);
                        const newPath = [...path, {
                            from: currentStation,
                            to: neighbor,
                            line_id: line.line_id,
                            line_name: line.line_name
                        }];
                        queue.push([neighbor, newPath]);
                    }
                });
            });
        }
        return null; // Route not found
    }

    btnFindTransfer.addEventListener('click', () => {
        const fromVal = transferFromInput.value.trim();
        const toVal = transferToInput.value.trim();
        
        if (!fromVal || !toVal) {
            showToast("출발역과 도착역을 입력하세요.", "error");
            return;
        }
        
        // Find if stations exist in dataset
        let fromExists = lines.some(l => l.stations.some(s => s.station_name === fromVal));
        let toExists = lines.some(l => l.stations.some(s => s.station_name === toVal));
        
        if (!fromExists || !toExists) {
            showToast("존재하지 않는 지하철역이 포함되어 있습니다.", "error");
            transferResult.classList.add('hidden');
            return;
        }
        
        const routeData = findSubwayRoute(fromVal, toVal);
        
        if (!routeData) {
            showToast("이동 경로를 찾지 못했습니다.", "error");
            transferResult.classList.add('hidden');
            return;
        }
        
        transferResult.classList.remove('hidden');
        routeStart.innerText = fromVal;
        routeEnd.innerText = toVal;
        
        if (routeData.direct) {
            routeTransferStation.innerText = "직통 노선";
            transferCarNum.innerText = "-";
            transferDoorNum.innerText = "-";
            transferDesc.innerHTML = `<i class="fa-solid fa-circle-check icon-accent"></i> 동일한 역입니다.`;
            transferMarkerCar.classList.add('hidden');
            return;
        }
        
        // Parse the edge path to identify transfers
        const path = routeData.path;
        const transfers = []; // Objects of { station_name, from_line_id, to_line_id, from_line_name, to_line_name }
        
        for (let i = 0; i < path.length - 1; i++) {
            if (path[i].line_id !== path[i+1].line_id) {
                // Line change occurs at boundary station path[i].to (which equals path[i+1].from)
                transfers.push({
                    station_name: path[i].to,
                    from_line_id: path[i].line_id,
                    to_line_id: path[i+1].line_id,
                    from_line_name: path[i].line_name,
                    to_line_name: path[i+1].line_name
                });
            }
        }
        
        if (transfers.length === 0) {
            // Direct route
            const lineName = path[0].line_name;
            routeTransferStation.innerText = "직통 노선";
            transferCarNum.innerText = "-";
            transferDoorNum.innerText = "-";
            transferDesc.innerHTML = `<i class="fa-solid fa-circle-check icon-accent"></i> [${lineName}] 직통 경로입니다. 환승이 필요하지 않습니다.`;
            transferMarkerCar.classList.add('hidden');
        } else {
            // Transfer route (supports multiple hops)
            // Let's summarize the first transfer junction as primary, but list details for all
            const mainTransfer = transfers[0];
            routeTransferStation.innerText = `${mainTransfer.station_name}역 환승${transfers.length > 1 ? ` 외 ${transfers.length - 1}곳` : ''}`;
            
            // Check if seeded recommendation exists for the first transfer
            const seededInfo = transfersData.find(t => 
                t.station_name === mainTransfer.station_name &&
                t.from_line_id == mainTransfer.from_line_id &&
                t.to_line_id == mainTransfer.to_line_id
            );
            
            const recCar = seededInfo ? seededInfo.recommended_car : 4; // Default middle car
            const recDoor = seededInfo ? seededInfo.recommended_door : 2;
            
            transferCarNum.innerText = recCar;
            transferDoorNum.innerText = recDoor;
            
            // Generate full detailed text description for all transfers in the path
            let detailText = "";
            transfers.forEach((t, idx) => {
                const info = transfersData.find(td => 
                    td.station_name === t.station_name &&
                    td.from_line_id == t.from_line_id &&
                    td.to_line_id == t.to_line_id
                );
                const c = info ? info.recommended_car : 4;
                const d = info ? info.recommended_door : 2;
                
                detailText += `[${t.station_name}역] ${t.from_line_name} ➡️ ${t.to_line_name} 환승은 ${c}호차 ${d}번 문 탑승 추천`;
                if (idx < transfers.length - 1) detailText += " | ";
            });
            
            transferDesc.innerText = detailText;
            
            // Show marker on platform visual for the first transfer
            transferMarkerCar.classList.remove('hidden');
            transferMarkerCar.innerText = `추천: ${recCar}호차 ${recCar}-${recDoor}`;
            const carPositionPercent = 10 + (recCar - 1) * 8.5;
            transferMarkerCar.style.left = `${carPositionPercent}%`;
        }
    });

    // -------------------------------------------------------------
    // Exit Nearest Car calculations
    // -------------------------------------------------------------
    exitSelectStation.addEventListener('change', () => {
        const stationId = exitSelectStation.value;
        exitSelectLine.innerHTML = '<option value="">노선을 선택하세요</option>';
        exitSelectLine.disabled = true;
        exitSelectNo.disabled = true;
        exitResult.classList.add('hidden');
        
        if (stationId) {
            // Find station name from ID
            let stationName = null;
            lines.forEach(line => {
                const found = line.stations.find(s => s.station_id == stationId);
                if (found) stationName = found.station_name;
            });
            
            if (stationName) {
                // Find all lines containing this station name
                const lineOptions = [];
                lines.forEach(line => {
                    const found = line.stations.some(s => s.station_name === stationName);
                    if (found) {
                        lineOptions.push(line);
                    }
                });
                
                lineOptions.forEach(line => {
                    const opt = document.createElement('option');
                    opt.value = line.line_id;
                    opt.text = line.line_name;
                    exitSelectLine.appendChild(opt);
                });
                
                exitSelectLine.disabled = false;
            }
        }
    });
    
    exitSelectLine.addEventListener('change', () => {
        if (exitSelectLine.value) {
            exitSelectNo.disabled = false;
            triggerExitCalculation();
        } else {
            exitSelectNo.disabled = true;
        }
    });
    
    exitSelectNo.addEventListener('change', triggerExitCalculation);
    
    function triggerExitCalculation() {
        const stationId = exitSelectStation.value;
        const lineId = exitSelectLine.value;
        const exitNo = exitSelectNo.value;
        
        if (!stationId || !lineId || !exitNo) return;
        
        // Find station name
        let stationName = null;
        lines.forEach(line => {
            const found = line.stations.find(s => s.station_id == stationId);
            if (found) stationName = found.station_name;
        });
        
        const exitInfo = exitsData.find(e => 
            e.station_name === stationName &&
            e.line_id == lineId &&
            e.exit_no === exitNo
        );
        
        exitResult.classList.remove('hidden');
        
        if (exitInfo) {
            exitCarNum.innerText = exitInfo.recommended_car;
            exitDoorNum.innerText = exitInfo.recommended_door;
            exitDesc.innerText = `${exitNo} 이용 시 ${exitInfo.recommended_car}호차 ${exitInfo.recommended_door}번 문 탑승 추천`;
        } else {
            const val = getHashCode(`${stationName}-${lineId}-${exitNo}`);
            const recCar = (val % 8) + 1;
            const recDoor = (val % 4) + 1;
            exitCarNum.innerText = recCar;
            exitDoorNum.innerText = recDoor;
            exitDesc.innerText = `${exitNo} 이용 시 ${recCar}호차 ${recDoor}번 문 탑승 추천 (통계 기반)`;
        }
    }

    // -------------------------------------------------------------
    // Report Form & Options Selectors
    // -------------------------------------------------------------
    reportLine.addEventListener('change', () => {
        const lineId = reportLine.value;
        reportStation.innerHTML = '<option value="">역 선택</option>';
        reportStation.disabled = true;
        
        if (lineId) {
            const line = lines.find(l => l.line_id == lineId);
            if (line) {
                line.stations.forEach(station => {
                    const opt = document.createElement('option');
                    opt.value = station.station_id;
                    opt.text = station.station_name;
                    reportStation.appendChild(opt);
                });
                reportStation.disabled = false;
            }
            
            const maxCars = (lineId == 7) ? 8 : 10;
            reportCar.innerHTML = '<option value="">호차 선택</option>';
            for (let c = 1; c <= maxCars; c++) {
                const opt = document.createElement('option');
                opt.value = c;
                opt.text = `${c}호차`;
                reportCar.appendChild(opt);
            }
        }
    });
    
    document.querySelector('[data-tab="tab-report"]').addEventListener('click', () => {
        if (selectedLineId) {
            reportLine.value = selectedLineId;
            reportLine.dispatchEvent(new Event('change'));
            
            if (selectedStationId) {
                // Find station name from selectedStationId
                let stationName = null;
                const line = lines.find(l => l.line_id == selectedLineId);
                if (line) {
                    const s = line.stations.find(s => s.station_id == selectedStationId);
                    if (s) stationName = s.station_name;
                }
                
                setTimeout(() => {
                    // Match station in report dropdown by station_id or matching station_name
                    const reportOpts = Array.from(reportStation.options);
                    const matchOpt = reportOpts.find(o => o.text === stationName);
                    if (matchOpt) {
                        reportStation.value = matchOpt.value;
                    }
                }, 50);
            }
        }
        reportTrainNo.value = inputTrainNo.value;
    });
    
    formReport.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const lineId = reportLine.value;
        const stationId = reportStation.value;
        const trainNo = reportTrainNo.value.trim();
        const carNo = reportCar.value;
        const selectedTypeInput = document.querySelector('input[name="report_type"]:checked');
        const commentVal = reportComment.value.trim();
        
        if (!lineId || !stationId || !trainNo || !carNo || !selectedTypeInput) {
            showToast("제보 형식을 확인해 주세요.", "error");
            return;
        }
        
        const payload = {
            username: "익명 제보자",
            line_id: parseInt(lineId),
            station_id: parseInt(stationId),
            train_no: trainNo,
            car_no: parseInt(carNo),
            report_type: selectedTypeInput.value,
            comment: commentVal,
            timestamp: new Date().toISOString()
        };
        
        const reports = getLocalReports();
        reports.push(payload);
        saveLocalReports(reports);
        
        showToast("실시간 제보가 성공적으로 등록되었습니다!", "success");
        formReport.reset();
        
        document.querySelectorAll('.report-type-btn input').forEach(inp => inp.checked = false);
        
        setTimeout(() => {
            const redirectTab = payload.report_type.startsWith('congestion') ? 'tab-congestion' : 'tab-cooling';
            const tabBtn = document.querySelector(`[data-tab="${redirectTab}"]`);
            if (tabBtn) tabBtn.click();
        }, 1000);
    });

    // -------------------------------------------------------------
    // Toast Notification System
    // -------------------------------------------------------------
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let iconHtml = '<i class="fa-solid fa-circle-check"></i>';
        if (type === 'error') {
            iconHtml = '<i class="fa-solid fa-triangle-exclamation"></i>';
        }
        
        toast.innerHTML = `
            ${iconHtml}
            <span>${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('hide');
            toast.addEventListener('animationend', () => {
                toast.remove();
            });
        }, 3500);
    }
});

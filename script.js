// State Management
let currentCategory = 'all';
let currentSearch = '';
let currentPage = 1;
const videosPerPage = 8;

// DOM Elements
let videoGrid, loadMoreBtn, loadMoreContainer, noResults, searchForm, searchInput, categoriesNav;

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM Elements
    videoGrid = document.getElementById('videoGrid');
    loadMoreBtn = document.getElementById('loadMoreBtn');
    loadMoreContainer = document.getElementById('loadMoreContainer');
    noResults = document.getElementById('noResults');
    searchForm = document.getElementById('searchForm');
    searchInput = document.getElementById('searchInput');
    categoriesNav = document.getElementById('categories');

    // Initialize on homepage
    if (videoGrid) {
        initHomepage();
        
        // Handle search query from URL
        const urlParams = new URLSearchParams(window.location.search);
        const searchQuery = urlParams.get('search');
        if (searchQuery) {
            searchInput.value = searchQuery;
            currentSearch = searchQuery.toLowerCase();
            renderVideos();
        }
    }
    
    // Search redirect from detail page
    if (searchForm && window.location.pathname.includes('video-detail')) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query) {
                window.location.href = `index.html?search=${encodeURIComponent(query)}`;
            }
        });
    }
});

function initHomepage() {
    renderVideos();
    setupEventListeners();
}

function setupEventListeners() {
    // Search form
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            currentSearch = searchInput.value.trim().toLowerCase();
            currentPage = 1;
            renderVideos();
        });

        // Live search on input
        searchInput.addEventListener('input', function() {
            currentSearch = this.value.trim().toLowerCase();
            currentPage = 1;
            renderVideos();
        });
    }

    // Category buttons
    if (categoriesNav) {
        categoriesNav.addEventListener('click', function(e) {
            if (e.target.classList.contains('category-btn')) {
                // Update active state
                document.querySelectorAll('.category-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                e.target.classList.add('active');

                // Filter by category
                currentCategory = e.target.dataset.category;
                currentPage = 1;
                renderVideos();
            }
        });
    }

    // Load more button
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            currentPage++;
            renderVideos(true);
        });
    }
}

function getFilteredVideos() {
    return videosData.filter(video => {
        const matchesCategory = currentCategory === 'all' || video.category === currentCategory;
        const matchesSearch = currentSearch === '' || 
            video.title.toLowerCase().includes(currentSearch) ||
            video.description.toLowerCase().includes(currentSearch);
        return matchesCategory && matchesSearch;
    });
}

function renderVideos(append = false) {
    const filteredVideos = getFilteredVideos();
    const startIndex = 0;
    const endIndex = currentPage * videosPerPage;
    const videosToShow = filteredVideos.slice(startIndex, endIndex);

    // Clear grid if not appending
    if (!append) {
        videoGrid.innerHTML = '';
    }

    // Show no results message if needed
    if (videosToShow.length === 0) {
        noResults.style.display = 'block';
        loadMoreContainer.style.display = 'none';
        return;
    } else {
        noResults.style.display = 'none';
    }

    // Get videos to render (only new ones if appending)
    const videosToRender = append 
        ? filteredVideos.slice((currentPage - 1) * videosPerPage, endIndex)
        : videosToShow;

    // Render video cards
    videosToRender.forEach(video => {
        const card = createVideoCard(video);
        videoGrid.appendChild(card);
    });

    // Show/hide load more button
    if (endIndex >= filteredVideos.length) {
        loadMoreContainer.style.display = 'none';
    } else {
        loadMoreContainer.style.display = 'block';
    }
}

function createVideoCard(video) {
    const card = document.createElement('a');
    card.href = `video-detail.html?id=${video.id}`;
    card.className = 'video-card';
    
    card.innerHTML = `
        <div class="thumbnail-container">
            <img src="${video.thumbnail}" alt="${video.title}" class="thumbnail" loading="lazy">
            <span class="duration">${video.duration}</span>
        </div>
        <div class="video-info">
            <h3 class="video-title">${video.title}</h3>
            <div class="video-meta">
                <span>👁 ${formatViews(video.views)} views</span>
                <span>📅 ${formatDate(video.uploadDate)}</span>
            </div>
        </div>
    `;
    
    return card;
}

// Video Detail Page Functions
function loadVideoDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const videoId = parseInt(urlParams.get('id'));
    
    if (!videoId) {
        window.location.href = 'index.html';
        return;
    }

    const video = videosData.find(v => v.id === videoId);
    
    if (!video) {
        window.location.href = 'index.html';
        return;
    }

    // Update page title
    document.title = `${video.title} - VidShare`;

    // Update video player
    const videoIframe = document.getElementById('videoIframe');
    if (videoIframe) {
        videoIframe.src = video.embedUrl;
    }

    // Update video info
    document.getElementById('videoTitle').textContent = video.title;
    document.getElementById('videoViews').innerHTML = `<span>👁</span><span>${formatViews(video.views)} views</span>`;
    document.getElementById('videoDuration').innerHTML = `<span>⏱</span><span>${video.duration}</span>`;
    document.getElementById('videoDate').innerHTML = `<span>📅</span><span>${formatDate(video.uploadDate)}</span>`;
    document.getElementById('videoCategory').innerHTML = `<span>📁</span><span>${capitalizeFirst(video.category)}</span>`;
    document.getElementById('videoDescription').textContent = video.description;

    // Setup download button (placeholder URL)
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.href = `https://example.com/download?video=${videoId}`;
    }

    // Setup download options
    document.querySelectorAll('.download-option').forEach(option => {
        const quality = option.dataset.quality;
        option.href = `https://example.com/download?video=${videoId}&quality=${quality}`;
    });

    // Load related videos
    loadRelatedVideos(video);
}

function loadRelatedVideos(currentVideo) {
    const relatedContainer = document.getElementById('relatedVideos');
    if (!relatedContainer) return;

    // Get videos from same category, excluding current
    let related = videosData.filter(v => 
        v.id !== currentVideo.id && v.category === currentVideo.category
    );

    // If not enough, add random videos
    if (related.length < 4) {
        const otherVideos = videosData.filter(v => 
            v.id !== currentVideo.id && v.category !== currentVideo.category
        );
        related = [...related, ...otherVideos.slice(0, 4 - related.length)];
    }

    // Show only 4 related videos
    related = related.slice(0, 4);

    relatedContainer.innerHTML = '';
    related.forEach(video => {
        const card = document.createElement('a');
        card.href = `video-detail.html?id=${video.id}`;
        card.className = 'video-card';
        
        card.innerHTML = `
            <div class="thumbnail-container">
                <img src="${video.thumbnail}" alt="${video.title}" class="thumbnail" loading="lazy">
                <span class="duration">${video.duration}</span>
            </div>
            <div class="video-info">
                <h3 class="video-title">${video.title}</h3>
                <div class="video-meta">
                    <span>👁 ${formatViews(video.views)} views</span>
                    <span>📅 ${formatDate(video.uploadDate)}</span>
                </div>
            </div>
        `;
        
        relatedContainer.appendChild(card);
    });
}

// Utility function
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

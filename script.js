async function loadJobs() {
    const jobContainer = document.getElementById('job-list');

    try {
        const response = await fetch('jobs.json');
        const jobs = await response.json();

        jobContainer.innerHTML = '';

        jobs.forEach(job => {
            const jobCard = document.createElement('article');
            jobCard.className = 'job-card';

            
            const formattedType = job.employmentType.replace('_', ' ');

            jobCard.innerHTML = `
                <div class="card-header">
                    <img src="${job.hiringOrganization.logo}" alt="${job.hiringOrganization.name} Logo" class="company-logo">
                    <h2 class="job-title">${job.title}</h2>
                </div>
                
                <div class="job-meta">
                    <span>${job.jobLocation.addressLocality}, ${job.jobLocation.addressCountry}</span>
                    <span>${formattedType}</span>
                </div>
                <div class="job-description">
                    ${job.description}
                </div>
                <a href="job-details.html?id=${job.id}" class="apply-btn">View Details</a>
            `;

            jobContainer.appendChild(jobCard);
        });

    } catch (error) {
        console.error('Error loading jobs:', error);
        jobContainer.innerHTML = '<p>Failed to load job postings.</p>';
    }
}

document.addEventListener('DOMContentLoaded', loadJobs);
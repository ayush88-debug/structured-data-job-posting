async function loadJobDetails() {
    const container = document.getElementById('job-detail-container');

    
    const urlParams = new URLSearchParams(window.location.search);
    const jobId = urlParams.get('id');

    if (!jobId) {
        container.innerHTML = '<p>Job not found. <a href="index.html">Return home</a></p>';
        return;
    }

    try {
        const response = await fetch('jobs.json');
        const jobs = await response.json();
        
        
        const job = jobs.find(j => j.id === jobId);

        if (!job) {
            container.innerHTML = '<p>Job not found. <a href="index.html">Return home</a></p>';
            return;
        }

        
        const formattedSalary = new Intl.NumberFormat('en-IN', { 
            style: 'currency', 
            currency: job.baseSalary.currency,
            maximumSignificantDigits: 3
        }).format(job.baseSalary.value);

        const formattedDate = new Date(job.datePosted).toLocaleDateString();
        const validUntil = new Date(job.validThrough).toLocaleDateString();

        
        container.innerHTML = `
            <div class="detail-header">
            <img src="${job.hiringOrganization.logo}" alt="${job.hiringOrganization.name} Logo" style="max-width: 100px; margin-bottom: 20px;">
                <h1 class="detail-title">${job.title}</h1>
                <div class="detail-meta">
                    <span>📍 ${job.jobLocation.streetAddress}, ${job.jobLocation.addressLocality}</span>
                    <span>💼 ${job.employmentType.replace('_', ' ')}</span>
                    <span>💰 ${formattedSalary} / ${job.baseSalary.unitText.toLowerCase()}</span>
                </div>
                <div class="detail-dates">
                    <small>Posted: ${formattedDate} • Apply before: ${validUntil}</small>
                </div>
            </div>

            <div class="detail-body">
                <h3>Job Description</h3>
                ${job.description}
                
                <div class="company-info">
                    <h3>About ${job.hiringOrganization.name}</h3>
                    <p>Visit our website: <a href="${job.hiringOrganization.sameAs}" target="_blank">${job.hiringOrganization.name}</a></p>
                </div>
            </div>

            <div class="action-area">
                <button class="apply-btn-large" onclick="alert('Application form would open here!')">Apply for this Position</button>
            </div>
        `;

        
        injectSchema(job);

    } catch (error) {
        console.error('Error:', error);
        container.innerHTML = '<p>Error loading details.</p>';
    }
}


function injectSchema(job) {
    const schemaData = {
        "@context": "https://schema.org/",
        "@type": "JobPosting",
        "title": job.title,
        "description": job.description,
        "identifier": {
            "@type": "PropertyValue",
            "name": job.hiringOrganization.name,
            "value": job.id
        },
        "datePosted": job.datePosted,
        "validThrough": job.validThrough,
        "employmentType": job.employmentType,
        "hiringOrganization": {
            "@type": "Organization",
            "name": job.hiringOrganization.name,
            "sameAs": job.hiringOrganization.sameAs,
            "logo": job.hiringOrganization.logo
        },
        "jobLocation": {
            "@type": "Place",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": job.jobLocation.streetAddress,
                "addressLocality": job.jobLocation.addressLocality,
                "addressRegion": job.jobLocation.addressRegion,
                "postalCode": job.jobLocation.postalCode,
                "addressCountry": job.jobLocation.addressCountry
            }
        },
        "baseSalary": {
            "@type": "MonetaryAmount",
            "currency": job.baseSalary.currency,
            "value": {
                "@type": "QuantitativeValue",
                "value": job.baseSalary.value,
                "unitText": job.baseSalary.unitText
            }
        }
    };

    const scriptTag = document.createElement('script');
    scriptTag.type = "application/ld+json";
    scriptTag.text = JSON.stringify(schemaData);
    document.head.appendChild(scriptTag);
}

document.addEventListener('DOMContentLoaded', loadJobDetails);
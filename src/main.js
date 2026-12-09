import './style.css'

const departments = {
  "Kitchen": ["Executive Chef", "Sous Chef", "CDP", "Demi Chef de Partie", "Commis I", "Commis II", "Commis III", "Kitchen Trainee"],
    "F&B Service": ["F&B Manager", "Restaurant Manager", "Captain", "Senior Waiter", "Waiter", "Runner"],
      "Front Office": ["Front Office Manager", "Receptionist", "Guest Service Agent", "Night Auditor"],
        "Housekeeping": ["Executive Housekeeper", "Supervisor", "Room Attendant", "Laundry Attendant"],
          "Hotel Management": ["General Manager", "Operations Manager", "Duty Manager"],
            "Engineering": ["Chief Engineer", "Electrician", "Plumber", "AC Technician"],
              "Guest Relations": ["Guest Relations Manager", "Concierge"],
                "Other Hotel Jobs": ["HR Officer", "Accountant", "Storekeeper", "Security Officer"]
                }

                document.querySelector('#app').innerHTML = `
                  <header class="header">
                      <h1>CareerPilot AI</h1>
                          <p>Your Global Hospitality Career Partner</p>
                            </header>

                              <main class="container">
                                  <h2>Find Your Dream Hospitality Job</h2>
                                      <p>Explore opportunities across India and worldwide.</p>

                                          <section class="search-card">
                                                <h3>Smart Job Search</h3>

                                                      <label for="department">Department</label>
                                                            <select id="department">
                                                                    <option value="">Select Department</option>
                                                                            ${Object.keys(departments).map(d => `<option value="${d}">${d}</option>`).join('')}
                                                                                  </select>

                                                                                        <label for="position">Position</label>
                                                                                              <select id="position">
                                                                                                      <option value="">Select Position</option>
                                                                                                            </select>
                                                                                                                  <label for="country">Preferred Country</label>
                                                                                                                        <input id="country" placeholder="Example: Ireland, UAE, India">

                                                                                                                              <label for="location">Current Location</label>
                                                                                                                                    <input id="location" placeholder="Enter your city">

                                                                                                                                          <label for="experience">Experience</label>
                                                                                                                                                <select id="experience">
                                                                                                                                                        <option value="">Select Experience</option>
                                                                                                                                                                <option>Fresher</option>
                                                                                                                                                                        <option>1–2 Years</option>
                                                                                                                                                                                <option>3–5 Years</option>
                                                                                                                                                                                        <option>6–10 Years</option>
                                                                                                                                                                                                <option>10+ Years</option>
                                                                                                                                                                                                      </select>

                                                                                                                                                                                                            <label for="visa">Visa Sponsorship</label>
                                                                                                                                                                                                                  <select id="visa">
                                                                                                                                                                                                                          <option value="">Any</option>
                                                                                                                                                                                                                                  <option>Required</option>
                                                                                                                                                                                                                                          <option>Not Required</option>
                                                                                                                                                                                                                                                </select>

                                                                                                                                                                                                                                                      <button id="search">Search Jobs</button>
                                                                                                                                                                                                                                                            <p id="message"></p>
                                                                                                                                                                                                                                                                </section>
                                                                                                                                                                                                                                                                  </main>
                                                                                                                                                                                                                                                                  `

                                                                                                                                                                                                                                                                  document.querySelector('#department').addEventListener('change', (e) => {
                                                                                                                                                                                                                                                                    const roles = departments[e.target.value] || []
                                                                                                                                                                                                                                                                      document.querySelector('#position').innerHTML =
                                                                                                                                                                                                                                                                          '<option value="">Select Position</option>' +
                                                                                                                                                                                                                                                                              roles.map(role => `<option value="${role}">${role}</option>`).join('')
                                                                                                                                                                                                                                                                              })

                                                                                                                                                                                                                                                                              document.querySelector('#search').addEventListener('click', () => {
                                                                                                                                                                                                                                                                                document.querySelector('#message').textContent =
                                                                                                                                                                                                                                                                                    'Your search preferences are ready. Job search connection coming soon!'
                                                                                                                                                                                                                                                                                    })
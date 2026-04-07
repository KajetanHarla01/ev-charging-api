<h1>EV Charging API</h1>

<p>
A RESTful API for managing electric vehicle charging stations and charging sessions.
Built with <b>Node.js</b>, <b>Express</b>, and <b>TypeScript</b>.
</p>

<hr>

<h2>Features</h2>
<ul>
  <li>Manage charging stations (create, update, delete)</li>
  <li>Manage users</li>
  <li>Start and stop charging sessions</li>
  <li>Calculate charging cost based on session duration</li>
  <li>Prevent multiple sessions on the same station</li>
  <li>Retrieve active charging sessions</li>
</ul>

<hr>

<h2>Project Overview</h2>
<p>
This project demonstrates a backend system for handling EV charging infrastructure.
It follows a clean architecture approach with separation of concerns:
</p>

<ul>
  <li><b>Controllers</b> – handle HTTP requests and responses</li>
  <li><b>Services</b> – contain business logic</li>
  <li><b>Routes</b> – define API endpoints</li>
</ul>

<hr>

<h2>API Endpoints</h2>

<h3>Stations</h3>
<ul>
  <li>GET /stations</li>
  <li>POST /stations</li>
  <li>PATCH /stations/:id</li>
  <li>DELETE /stations/:id</li>
</ul>

<h3>Users</h3>
<ul>
  <li>GET /users</li>
  <li>POST /users</li>
  <li>PATCH /users/:id</li>
  <li>DELETE /users/:id</li>
</ul>

<h3>Sessions</h3>
<ul>
  <li>GET /sessions</li>
  <li>GET /sessions/active</li>
  <li>POST /sessions/start</li>
  <li>POST /sessions/:id/end</li>
  <li>DELETE /sessions/:id</li>
</ul>

<hr>

<h2>Tech Stack</h2>
<ul>
  <li>Node.js</li>
  <li>Express</li>
  <li>TypeScript</li>
  <li>Jest + Supertest (testing)</li>
</ul>

<hr>

<h2>Testing</h2>
<p>
The project includes integration tests using <b>Jest</b> and <b>Supertest</b>.
</p>

<hr>

<h2>Getting Started</h2>

<pre>
npm install
npm run dev
</pre>

<p>Server runs at:</p>

<pre>
http://localhost:3000
</pre>

<hr>

<h2>Notes</h2>
<ul>
  <li>Data is stored in memory (no database)</li>
  <li>Project focuses on backend logic and API design</li>
</ul>

<hr>

<h2>Author</h2>
<p>
Developed as a backend portfolio project.
</p>

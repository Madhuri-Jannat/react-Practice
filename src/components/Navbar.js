import React from 'react'

export default function () {
  return (
    <>

    <nav class="navbar navbar-expand-sm bg-dark navbar-dark">
  <div class="container-fluid">
    <ul class="navbar-nav">
      <li class="nav-item">
        <Link class="nav-link active" to="/">Home</Link>
      </li>
      <li class="nav-item">
        <Link class="nav-link" to="/link">About</Link>
      </li>
      <li class="nav-item">
        <Link class="nav-link" to="/another-link">Contact</Link>
      </li>
      <li class="nav-item">
        <Link class="nav-link disabled" to="/disabled">Events</Link>
      </li>
    </ul>
  </div>
</nav>
    </>
  )
}

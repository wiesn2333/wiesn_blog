<script setup lang="ts"></script>

<template>
    <header>
        <RouterLink class="title" to="/">The Bookshelf</RouterLink>
        <div style="flex: 1"></div>
        <nav>
            <RouterLink to="/">Home</RouterLink>
            <RouterLink to="/project">Project</RouterLink>
            <RouterLink to="/about">About</RouterLink>
        </nav>
    </header>
</template>

<style scoped>
header {
    user-select: none;

    padding-inline: 6px;
    flex: 1;
    min-width: 0;
    height: 54px;

    display: flex;
    align-items: center;
}

.title {
    all: unset;
    font-size: 16pt;
    font-weight: 700;
    white-space: nowrap;

    padding: 8px 10px 2px 10px;
    border-radius: 5px;
    transition: background-color 0.3s ease;
}

.title:hover {
    cursor: pointer;
    background-color: var(--shadow-color);
}

nav a {
    color: unset;
    font-size: 0.9rem;
    text-decoration: none;
    transition: background-color 0.3s ease;
    margin: 0 3px;
    padding: 5px 10px;
    border-radius: 3px;
}

nav a:hover {
    background-color: var(--shadow-color);
}

@media (max-width: 640px) {
    header {
        padding-inline: 4px;
    }

    .title {
        font-size: 12pt;
        padding: 6px 6px 2px;
    }

    nav a {
        font-size: 0.75rem;
        margin: 0 1px;
        padding: 4px 6px;
    }
}
</style>

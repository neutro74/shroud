<script>
  import Logo from '../Logo.svelte';
  import Group from '../ui/Group.svelte';
  import Row from '../ui/Row.svelte';
</script>

<Group>
  <Row label="Shroud" desc="Version 0.1 · a web proxy that works like a browser.">
    <span class="logo"><Logo size={26} /></span>
  </Row>
  <Row label="Built on" stack>
    <ul>
      <li><b>Scramjet</b> and its controller, Mercury Workshop (AGPL-3.0)</li>
      <li><b>Ultraviolet</b>, Titanium Network (MIT)</li>
      <li><b>libcurl.js</b>, <b>Epoxy</b>, <b>bare-mux</b>, <b>wisp-js</b>, Mercury Workshop</li>
      <li><b>Chrome DevTools</b> frontend (BSD-3-Clause) via <b>Chii</b> and <b>chobitsu</b> (MIT)</li>
      <li><b>Svelte</b>, <b>Lucide</b> icons and the <b>Geist</b> typeface</li>
    </ul>
  </Row>
</Group>

<style>
  .logo {
    color: var(--text);
  }
  ul {
    margin: 0;
    padding-left: 16px;
    color: var(--muted);
    font-size: 12px;
    line-height: 1.8;
  }
  b {
    color: var(--text);
    font-weight: 550;
  }
</style>

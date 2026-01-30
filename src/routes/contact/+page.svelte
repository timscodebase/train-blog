<script lang="ts">
	let { data } = $props()
</script>

<h1>Contact</h1>
<h2>{data.contact.name}</h2>
<h3>{data.contact.phone}</h3>
<h4>{data.contact.address}</h4>

import { environmentClients, reconcileGithubRegistry, releaseDiagnostic } from './github-release-writer'

async function main() {
  const { metadata, alias, writer } = environmentClients()
  const result = await reconcileGithubRegistry({ metadata, alias, writer }, {
    registeredId: process.env.REGISTERED_ID ?? '',
    observedId: process.env.OBSERVED_ID ?? '',
    commitSha: process.env.OBSERVED_COMMIT ?? '',
    revision: Number(process.env.REGISTRY_REVISION || 'invalid'),
  })
  console.log(JSON.stringify(result))
}

main().catch(error => {
  console.error(`Registry verification failed (${releaseDiagnostic(error)}). Check the latest revision before any new operation.`)
  process.exitCode = 1
})

import Window from "./Window";

/** Chatbot de provisioning ArcTic : une description en langage naturel devient une infra. */
export default function ArcticChat() {
  return (
    <Window title="arctic.cloud / assistant de provisioning" kind="illustration">
      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className="space-y-3 p-5 text-[12.5px]">
          <div className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-gradient-brand px-3.5 py-2 text-white">
            Il me faut une appli web avec une base PostgreSQL, accessible depuis
            l&apos;extérieur.
          </div>
          <div className="w-fit max-w-[95%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-foreground/85">
            <p>Voici ce que je propose de provisionner :</p>
            <ul className="mt-2 space-y-1 font-mono text-[11px] text-muted">
              <li>
                <span className="text-accent-2">▸</span> réseau + groupe de sécurité
              </li>
              <li>
                <span className="text-accent-2">▸</span> déploiement web (2 réplicas)
              </li>
              <li>
                <span className="text-accent-2">▸</span> PostgreSQL + volume persistant
              </li>
              <li>
                <span className="text-accent-2">▸</span> IP flottante publique
              </li>
            </ul>
            <div className="mt-3 flex gap-2">
              <span className="rounded-full bg-accent-3/15 px-2.5 py-1 font-mono text-[10px] text-accent-3">
                Appliquer
              </span>
              <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-muted">
                Voir le plan
              </span>
            </div>
          </div>
        </div>
        <div className="border-t border-white/[0.07] bg-black/20 p-4 font-mono text-[11px] leading-relaxed sm:border-l sm:border-t-0">
          <p className="text-muted"># plan généré</p>
          <p>
            <span className="text-accent-3">+</span> openstack_networking_network
          </p>
          <p>
            <span className="text-accent-3">+</span> openstack_compute_instance
          </p>
          <p>
            <span className="text-accent-3">+</span> kubernetes_deployment.web
          </p>
          <p>
            <span className="text-accent-3">+</span> kubernetes_service.web
          </p>
          <p>
            <span className="text-accent-3">+</span> postgresql (stateful)
          </p>
          <p className="mt-2 text-accent-2">terraform · ansible · k8s</p>
        </div>
      </div>
    </Window>
  );
}

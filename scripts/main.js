import { world, system } from "@minecraft/server";

world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
  //   world.sendMessage(`${player.name} initialSpawn=${initialSpawn}`);

  if (!initialSpawn) return;

  const original = {
    x: player.location.x,
    y: player.location.y,
    z: player.location.z,
  };

  player.teleport({
    x: original.x,
    y: original.y + 400,
    z: original.z,
  });

  system.runTimeout(() => {
    const health = player.getComponent("minecraft:health");
    health.setCurrentValue(2);

    player.teleport(original);
  }, 40);
});

system.runInterval(() => {
  for (const player of world.getPlayers()) {
    const health = player.getComponent("minecraft:health");

    if (health.currentValue > 2) {
      health.setCurrentValue(2);
    }
  }
});

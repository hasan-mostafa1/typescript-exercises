abstract class StreetFighter {
  fight(): void {
    console.log(`${this.name} attacks with ${this.getSpecialAttack()}`);
  }

  abstract getSpecialAttack(): string;
  abstract get name(): string;
}

class Ryu extends StreetFighter {
  getSpecialAttack(): string {
    return "Hadoken!";
  }
  get name(): string {
    return "Ryu";
  }
}

class ChunLi extends StreetFighter {
  getSpecialAttack(): string {
    return "Lightning kick!";
  }
  get name(): string {
    return "Chun-Li";
  }
}

const ryu = new Ryu();
ryu.fight();

const chunLi = new ChunLi();
chunLi.fight();

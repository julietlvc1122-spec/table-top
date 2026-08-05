/**
 * A wizard can cast a spell if they have the spell prepared.
 * They can also cast it from a scroll even if it is not prepared.
 * @param {boolean} isSpellPrepared - whether the spell is prepared
 * @param {boolean} hasScroll - whether the wizard has a scroll of the spell
 * @returns {boolean} whether the wizard can cast the spell
 */
function canCastSpell(isSpellPrepared, hasScroll) {
  if (isSpellPrepared === true || hasScroll === true) {
    return true;
  }
  return false;
}
// const wizardCastYourSpell = ("prepared", "obtained");
// const castSpell = "expeliarmus";
// const unsatisfiedSpell = "You're not ready to cast your spell";
console.log(canCastSpell(true, true));
console.log(canCastSpell(true, false));
console.log(canCastSpell(false, false));
console.log(canCastSpell(false, true));
/**
 * A creature is hidden from an observer if it is actively hiding
 * or if the observer is not aware of it.
 * @param {boolean} hiding - whether the creature is actively hiding
 * @param {boolean} aware - whether the observer is aware of the creature
 * @returns {boolean} whether the creature is hidden from the observer
 */
function isHidden(hiding, aware) {
  if (hiding === true || aware === false) {
    return true;
  } else if (aware === true) {
    return false;
  }
}
console.log(isHidden(true, true)); // you are hidden bc actively hidding
console.log(isHidden(true, false)); // hidden because both are true
console.log(isHidden(false, false)); // hidden Bc one is true
console.log(isHidden(false, true)); // not hidden bc the observer is aware
/**
 * A strike hits if the attack value is greater than or equal
 * to the target's armor class (AC).
 * @param {number} attack - the attack value
 * @param {number} ac - the armor class to beat
 * @returns {boolean} whether the strike hits
 */
function doesStrikeHit(attack, ac) {
  if (attack >= ac) {
    return true;
  }
  return false;
}
console.log(doesStrikeHit(11, 9));
console.log(doesStrikeHit(9, 11));
/**
 * A strike is a critical hit if the attack value is at least
 * 10 greater than the target's armor class (AC).
 * @param {number} attack - the attack value
 * @param {number} ac - the armor class to beat
 * @returns {boolean} whether the strike is a critical hit
 */
function doesStrikeCrit(attack, ac) {
  if (attack >= ac + 10) {
    return true;
  }
  return false;
}
console.log(doesStrikeCrit(21, 9));
console.log(doesStrikeCrit(22, 20));
/**
 * A creature can restore hit points (HP) by healing,
 * but its total HP cannot exceed its maximum HP.
 * @param {number} maxHp - maximum hit points
 * @param {number} currentHp - current hit points
 * @param {number} healAmount - amount to heal
 * @returns {number} total hit points after healing
 */
function heal(maxHp, currentHp, healAmount) {
  if (currentHp + healAmount >= maxHp) {
    return maxHp;
  } else {
    return currentHp + healAmount;
  }
}
console.log(heal(10, 3, 4));
console.log(heal(10, 3, 9));
/**
 * When a character uses a skill they have proficiency in,
 * they get to add a bonus to their attempt.
 *
 * | Rank       | Bonus     |
 * | ---        | ---       |
 * | untrained  | 0         |
 * | trained    | level + 2 |
 * | expert     | level + 4 |
 * | master     | level + 6 |
 * | legendary  | level + 8 |
 *
 * @param {number} level - level of the character
 * @param {string} rank - character's proficiency rank
 * @returns {number} the character's proficiency bonus
 */
function getProficiencyBonus(level, rank) {
  if (level === 1 && rank === "untrained") {
    return level + 0;
  }
  if (level === 2 && rank === "trained") {
    return level + 2;
  }
  if (level === 3 && rank === "expert") {
    return level + 4;
  }
  if (level === 4 && rank === "master") {
    return level + 6;
  }
  if (level === 5 && rank === "legendary") return level + 8;
}
console.log(getProficiencyBonus(1, "untrained"));
console.log(getProficiencyBonus(2, "trained"));
console.log(getProficiencyBonus(3, "expert"));
console.log(getProficiencyBonus(4, "master"));
console.log(getProficiencyBonus(5, "legendary"));
/**
 * A creature can get a bonus to its armor class (AC) by taking cover.
 * If the creature is behind an obstacle, it gets a +2 bonus to its AC,
 * unless the creature is actively taking cover, in which case it gets
 * a +4 bonus to its AC.
 * A creature that is not behind an obstacle gets no bonus to its AC.
 * @param {boolean} behindObstacle - whether the creature is behind an obstacle
 * @param {boolean} takingCover - whether the creature is actively taking cover
 * @returns {number} the cover bonus to AC
 */
function getCoverBonus(behindObstacle, takingCover) {
  if (behindObstacle && takingCover) {
    return +4;
  } else if (behindObstacle !== true) {
    return 0;
  } else if (behindObstacle === true) {
    return +2;
  }
}

console.log(getCoverBonus(true, true));
console.log(getCoverBonus(false, false));
console.log(getCoverBonus(true, false));
console.log(getCoverBonus(false, true));
/**
 * A creature's current hit points (HP) is reduced by taking damage.
 * If the damage taken is greater than or equal to double its maximum
 * HP, the creature dies instantly.
 * A creature's HP cannot go below 0 unless it is dead.
 * @param {number} maxHp - maximum hit points
 * @param {number} currentHp - current hit points
 * @param {number} damage - damage taken
 * @returns {number} -1 if the creature dies instantly
 * @returns {number} 0 if the creature's HP drops to 0 or below
 * @returns {number} the creature's remaining HP after taking damage
 */
function getRemainingHp(maxHp, currentHp, damage) {
  if (damage >= maxHp * 2) {
    return -1;
  } else if (currentHp - damage === 0) {
    return 0;
  } else if (currentHp - damage !== 0) {
    return currentHp - damage;
  }
}
console.log("mah", getRemainingHp(20, 20, 45));
console.log("meep", getRemainingHp(30, 20, 20));
console.log("morp", getRemainingHp(20, 20, 10));
/**
 * All creatures can see in bright light.
 * Creatures with low-light vision can also see in dim light.
 * Creatures with darkvision can see in all light conditions.
 * @param {string} light - light condition: "bright", "dim", or "dark"
 * @param {string} vision - vision type: "average", "low-light", or "dark"
 * @returns {boolean} whether the creature can see
 */
function canSee(light, vision) {
  if (light === "bright") {
    return true;
  }
  if (light === "dim") {
    return vision === "low-light" || vision === "dark";
  }
  if (light === "dark") {
    return vision === "dark";
  }
  return false;
}

console.log(canSee("bright", "low-light"));
console.log(canSee("dim", "average"));
console.log(canSee("dark", "average"));
console.log(canSee("bright", "low-light"));
/**
 * A strike deals damage if it hits, unless the strike is a critical hit,
 * in which case it deals double damage.
 * If the strike does not hit, it deals 0 damage.
 * Hint: you can use the functions you wrote above :)
 * @param {number} attack - the attack value
 * @param {number} ac - the armor class to beat
 * @param {number} damage - damage on a normal hit
 * @returns {number} damage dealt by the strike
 */
function getStrikeDamage(attack, ac, damage) {
  if (attack === damage) {
    return damage;
  } else if (damage <= ac) {
    return 0;
  } else if (damage >= ac) {
    return damage * 2;
  }
}
console.log(getStrikeDamage(10, 20, 10));
console.log(getStrikeDamage(0, 20, 10));
console.log(getStrikeDamage(10, 20, 21));

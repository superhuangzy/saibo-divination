// 检查签诗数据重复项的脚本
import { qianShiPoems } from './src/utils/divinationAlgorithms/qianShi.ts';

// 检查重复的签诗内容
const contentSet = new Set();
const duplicateContents = [];

for (const poem of qianShiPoems) {
  if (contentSet.has(poem.content)) {
    duplicateContents.push({
      number: poem.number,
      title: poem.title,
      content: poem.content
    });
  } else {
    contentSet.add(poem.content);
  }
}

console.log('重复的签诗内容：');
if (duplicateContents.length > 0) {
  duplicateContents.forEach(poem => {
    console.log(`第${poem.number}签 ${poem.title}: ${poem.content}`);
  });
} else {
  console.log('无重复内容');
}

// 检查重复的签诗解释
const explanationSet = new Set();
const duplicateExplanations = [];

for (const poem of qianShiPoems) {
  if (explanationSet.has(poem.explanation)) {
    duplicateExplanations.push({
      number: poem.number,
      title: poem.title,
      explanation: poem.explanation
    });
  } else {
    explanationSet.add(poem.explanation);
  }
}

console.log('\n重复的签诗解释：');
if (duplicateExplanations.length > 0) {
  duplicateExplanations.forEach(poem => {
    console.log(`第${poem.number}签 ${poem.title}: ${poem.explanation.substring(0, 50)}...`);
  });
} else {
  console.log('无重复解释');
}

// 检查重复的签诗寓意
const meaningSet = new Set();
const duplicateMeanings = [];

for (const poem of qianShiPoems) {
  if (meaningSet.has(poem.meaning)) {
    duplicateMeanings.push({
      number: poem.number,
      title: poem.title,
      meaning: poem.meaning
    });
  } else {
    meaningSet.add(poem.meaning);
  }
}

console.log('\n重复的签诗寓意：');
if (duplicateMeanings.length > 0) {
  duplicateMeanings.forEach(poem => {
    console.log(`第${poem.number}签 ${poem.title}: ${poem.meaning}`);
  });
} else {
  console.log('无重复寓意');
}

// 检查签诗编号是否连续
const numbers = qianShiPoems.map(poem => poem.number).sort((a, b) => a - b);
let missingNumbers = [];
for (let i = 1; i <= 100; i++) {
  if (!numbers.includes(i)) {
    missingNumbers.push(i);
  }
}

console.log('\n缺失的签诗编号：');
if (missingNumbers.length > 0) {
  console.log(missingNumbers);
} else {
  console.log('无缺失编号');
}

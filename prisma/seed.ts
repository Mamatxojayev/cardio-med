import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main(){
 const clinic=await prisma.clinic.upsert({where:{id:'demo-clinic'},update:{},create:{id:'demo-clinic',name:'CARDIO MED klinikasi',address:'Toshkent shahri',description:'Demo hamkor klinika',verified:true}});
 const items=[['Madina Karimova','Kardiolog',12,180000],['Azizbek Rahimov','Nevrolog',9,150000],['Dilnoza Islomova','Endokrinolog',11,160000],['Sardor Usmonov','Terapevt',7,120000]] as const;
 for(const [fullName,specialty,experienceYears,consultationPrice] of items){await prisma.doctor.create({data:{fullName,specialty,experienceYears,consultationPrice,languages:['uz','ru'],clinicId:clinic.id}})}
}
main().finally(()=>prisma.$disconnect());

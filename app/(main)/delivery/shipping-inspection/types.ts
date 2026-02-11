import z from "zod";

export const DeliverySchema = z.object({
    id: z.number().positive().optional(),
    projectId: z.string(), //프로젝트 ID
    productName: z.string(), //제품명
    customerName: z.string(), //거래처명
    storeDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    testDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

// 개별 아이템 스키마
const WindItemSchema = z.object({
    windId: z.number().optional(),
    windName: z.string().optional(),
    windValue: z.number().optional(),
    windUnit: z.string().optional(),
});

const InsulationItemSchema = z.object({
    insulationId: z.number().optional(),
    insulationName: z.string().optional(),
    insulationValue: z.number().optional(),
    insulationUnit: z.string().optional(),
});

const IndexItemSchema = z.object({
    indexId: z.number().optional(),
    indexName: z.string().optional(),
    indexValue: z.number().optional(),
    indexUnit: z.string().optional(),
});

const NoLoadItemSchema = z.object({
    noLoadId: z.number().optional(),
    noLoadName: z.string().optional(),
    noLoadValue: z.number().optional(),
});

const LoadItemSchema = z.object({
    loadId: z.number().optional(),
    loadName: z.string().optional(),
    loadValue: z.number().optional(),
});

export const ElectricSchema = z.object({
    deliveryId: z.number().optional(),

    // Wind (권선저항)
    windList: z.array(WindItemSchema).optional(),
    windTestId: z.number().optional(),
    windReferId: z.number().optional(),
    windTestMethod: z.string().optional(),
    windAllowLimit: z.string().optional(),
    windTestResult: z.string().optional(),

    // Insulation (절연저항)
    insulationList: z.array(InsulationItemSchema).optional(),
    insulationTestId: z.number().optional(),
    insulationReferId: z.number().optional(),
    insulationTestMethod: z.string().optional(),
    insulationAllowLimit: z.string().optional(),
    insulationTestResult: z.string().optional(),

    // Index (지수)
    indexList: z.array(IndexItemSchema).optional(),
    indexTestId: z.number().optional(),
    indexReferId: z.number().optional(),
    indexTestMethod: z.string().optional(),
    indexAllowLimit: z.string().optional(),
    indexTestResult: z.string().optional(),

    // Axial (축방향)
    axialId: z.number().optional(),
    driveEnd: z.number().optional(),
    nonDriveEnd: z.number().optional(),
    axialTestMethod: z.string().optional(),
    axialAllowLimit: z.string().optional(),
    axialTestResult: z.string().optional(),

    // Insulation Pressure (절연내압)
    insulationPressureId: z.number().optional(),
    insulationPressureValue: z.number().optional(),
    insulationPressureTestMethod: z.string().optional(),
    insulationPressureAllowLimit: z.string().optional(),
    insulationPressureTestResult: z.string().optional(),

    // No Load (무부하)
    noLoadList: z.array(NoLoadItemSchema).optional(),
    noLoadTestId: z.number().optional(),
    noLoadReferId: z.number().optional(),
    noLoadTestMethod: z.string().optional(),
    noLoadAllowLimit: z.string().optional(),
    noLoadTestResult: z.string().optional(),

    // Load (부하)
    loadList: z.array(LoadItemSchema).optional(),
    loadTestId: z.number().optional(),
    loadReferId: z.number().optional(),
    loadTestMethod: z.string().optional(),
    loadAllowLimit: z.string().optional(),
    loadTestResult: z.string().optional(),
});

export const TempSchema = z.object({
    deliveryId: z.number().optional(),
    windId: z.number().optional(),
    windTestMethod: z.string().optional(),
    windAllowLimit: z.string().optional(),
    windTestResult: z.string().optional(),
    bearingId: z.number().optional(),
    bearingTestMethod: z.string().optional(),
    bearingAllowLimit: z.string().optional(),
    bearingTestResult: z.string().optional(),
    heaterInsulationId: z.number().optional(),
    heaterInsulationValue: z.number().optional(),
    heaterInsulationUnit: z.string().optional(),
    heaterInsulationTestMethod: z.string().optional(),
    heaterInsulationAllowLimit: z.string().optional(),
    heaterInsulationTestResult: z.string().optional(),
    heaterWindId: z.number().optional(),
    heaterWindValue: z.number().optional(),
    heaterWindUnit: z.string().optional(),
    heaterWindTestMethod: z.string().optional(),
    heaterWindAllowLimit: z.string().optional(),
    heaterWindTestResult: z.string().optional(),
    rtd1: z.number().optional(),
    rtd2: z.number().optional(),
    rtd3: z.number().optional(),
    rtd4: z.number().optional(),
    rtd5: z.number().optional(),
    rtd6: z.number().optional(),
    rtd7: z.number().optional(),
    rtd8: z.number().optional(),
    rtd9: z.number().optional(),
    rtd10: z.number().optional(),
    btd1: z.number().optional(),
    btd2: z.number().optional(),
});

export const MachineSchema = z.object({
    deliveryId: z.number().optional(),
    roundnessId: z.number().optional(),
    value0: z.number().optional(),
    value90: z.number().optional(),
    value180: z.number().optional(),
    value270: z.number().optional(),
    roundnessTestMethod: z.string().optional(),
    roundnessAllowLimit: z.string().optional(),
    roundnessTestResult: z.string().optional(),
    amplitudeH: z.number().optional(),
    amplitudeV: z.number().optional(),
    amplitudeS: z.number().optional(),
    speedH: z.number().optional(),
    speedV: z.number().optional(),
    speedS: z.number().optional(),
    nonAmplitudeH: z.number().optional(),
    nonAmplitudeV: z.number().optional(),
    nonAmplitudeS: z.number().optional(),
    nonSpeedH: z.number().optional(),
    nonSpeedV: z.number().optional(),
    nonSpeedS: z.number().optional(),
    vibrationTestMethod: z.string().optional(),
    vibrationAllowLimit: z.string().optional(),
    vibrationTestResult: z.string().optional(),
});

export const EtcSchema = z.object({
    id: z.number().optional(),
    deliveryId: z.number().optional(),
    etcId: z.number().optional(),
    nameplate: z.string().optional(),
    painting: z.string().optional(),
    surface: z.string().optional(),
    noiseTestMethod: z.string().optional(),
    noiseAllowLimit: z.string().optional(),
    noiseTestResult: z.string().optional(),
});

export type DeliveryType = z.infer<typeof DeliverySchema>;
export type ElectricType = z.infer<typeof ElectricSchema>;
export type TempType = z.infer<typeof TempSchema>;
export type MachineType = z.infer<typeof MachineSchema>;
export type EtcType = z.infer<typeof EtcSchema>;
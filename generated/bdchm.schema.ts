export type EntityId = string;
export type PersonId = string;
export type DemographyId = string;
export type ParticipantId = string;
export type ResearchStudyId = string;
export type ConsentId = string;
export type VisitId = string;
export type OrganizationId = string;
export type ResearchStudyCollectionId = string;
export type QuestionnaireId = string;
export type QuestionnaireItemId = string;
export type QuestionnaireResponseId = string;
export type ConditionId = string;
export type ProcedureId = string;
export type ImagingStudyId = string;
export type ExposureId = string;
export type DrugExposureId = string;
export type DeviceExposureId = string;
export type DimensionalObservationId = string;
export type DimensionalObservationSetId = string;
export type FileId = string;
export type ImagingFileId = string;
export type DocumentId = string;
export type SpecimenId = string;
export type SpecimenContainerId = string;
export type SpecimenCreationActivityId = string;
export type SpecimenQualityObservationId = string;
export type SpecimenQuantityObservationId = string;
export type SpecimenProcessingActivityId = string;
export type SpecimenStorageActivityId = string;
export type SpecimenTransportActivityId = string;
export type BiologicProductId = string;
export type SubstanceId = string;
export type BodySiteId = string;
export type ObservationSetId = string;
export type ObservationId = string;
export type MeasurementObservationSetId = string;
export type MeasurementObservationId = string;
export type SdohObservationSetId = string;
export type SdohObservationId = string;
export type AssayId = string;
/**
* A base constrained set of enumerative values that can be used as a placeholder in a class expected to be further constrained in a subclass.
*/
export enum BaseEnum {
    
};
/**
* A constrained set of enumerative values drawn from the Data Use Ontology (DUO). The DUO is an ontology which represent data use conditions.
*/
export enum DataUseEnum {
    
    /** This data use permission indicates that use is allowed for general research use for any research purpose. This includes but is not limited to: health/medical/biomedical purposes, fundamental biology research, the study of population origins or ancestry, statistical methods and algorithms development, and social-sciences research. */
    GRU = "GRU",
    /** This data use permission indicates that use is allowed for health/medical/biomedical purposes; does not include the study of population origins or ancestry. */
    HMB = "HMB",
    /** This data use permission indicates that use is allowed provided it is related to the specified disease. This term should be coupled with a term describing a disease from an ontology to specify the disease the restriction applies to. DUO recommends MONDO be used, to provide the basis for automated evaluation. For more information see https://github.com/EBISPOT/DUO/blob/master/MONDO_Overview.md Other resources, such as the Disease Ontology, HPO, SNOMED-CT or others, can also be used. When those other resources are being used, this may require an extra mapping step to leverage automated matching algorithms. */
    DS = "DS",
    /** This data use modifier indicates that use of the data is limited to not-for-profit organizations and not-for-profit use, non-commercial use. */
    NPUNCU = "NPUNCU",
    /** This data use modifier indicates that the requestor must provide documentation of local IRB/ERB approval. */
    IRB = "IRB",
};
/**
* A constrained set of enumerative values containing the United States Office of Management and Budget (OMB) values for ethnicity.
*/
export enum EthnicityEnum {
    
    /** A person of Cuban, Mexican, Puerto Rican, South or Central American, or other Spanish culture or origin, regardless of race. The term, "Spanish origin" can be used in addition to "Hispanic or Latino". (OMB) */
    HISPANIC_OR_LATINO = "OMOP:38003563",
    /** A person not of Cuban, Mexican, Puerto Rican, South or Central American, or other Spanish culture or origin, regardless of race. */
    NOT_HISPANIC_OR_LATINO = "OMOP:38003564",
    /** Not known, not observed, not recorded, or refused. */
    UNKNOWN = "OMOP:45877986",
};
/**
* A constrained set of enumerative values containing the United States Office of Management and Budget (OMB) values for race.
*/
export enum RaceEnum {
    
    /** A person having origins in any of the original peoples of North and South America (including Central America) and who maintains tribal affiliation or community attachment. (OMB) */
    AMERICAN_INDIAN_OR_ALASKA_NATIVE = "OMOP:8657",
    /** A person having origins in any of the original peoples of the Far East, Southeast Asia, or the Indian subcontinent, including for example, Cambodia, China, India, Japan, Korea, Malaysia, Pakistan, the Philippine Islands, Thailand, and Vietnam. (OMB) */
    ASIAN = "OMOP:8515",
    /** A person having origins in any of the Black racial groups of Africa. Terms such as "Haitian" or "Negro" can be used in addition to "Black or African American". (OMB) */
    BLACK_OR_AFRICAN_AMERICAN = "OMOP:8516",
    /** A person having origins in any of the original peoples of the Middle East or North Africa, including, for example, Lebanese, Iranian, Egyptian, Syrian, Iraqi, and Israeli. (OMB) */
    MIDDLE_EASTERN_OR_NORTH_AFRICAN = "OMOP:38003615",
    /** Denotes a person having origins in any of the original peoples of Hawaii, Guam, Samoa, or other Pacific Islands. The term covers particularly people who identify themselves as part-Hawaiian, Native Hawaiian, Guamanian or Chamorro, Carolinian, Samoan, Chuukese (Trukese), Fijian, Kosraean, Melanesian, Micronesian, Northern Mariana Islander, Palauan, Papua New Guinean, Pohnpeian, Polynesian, Solomon Islander, Tahitian, Tokelauan, Tongan, Yapese, or Pacific Islander, not specified. */
    NATIVE_HAWAIIAN_OR_OTHER_PACIFIC_ISLANDER = "OMOP:8557",
    /** Not known, not observed, not recorded, or refused. */
    UNKNOWN = "OMOP:45877986",
    /** Denotes person with European, Middle Eastern, or North African ancestral origin who identifies, or is identified, as White. */
    WHITE = "OMOP:8527",
    /** A person having more than one race. */
    MORE_THAN_ONE_RACE = "OMOP:45880900",
};
/**
* A constrained set of enumerative values containing the OMOP values for sex.
*/
export enum SexEnum {
    
    /** A person who belongs to the sex that normally produces sperm. */
    MALE = "OMOP:8507",
    /** A person who belongs to the sex that normally produces ova. */
    FEMALE = "OMOP:8532",
    /** Not known, not observed, not recorded, or refused. */
    UNKNOWN = "OMOP:45877986",
};
/**
* A constrained set of enumerative values containing the NCBITaxon values for cellular organisms.
*/
export enum CellularOrganismSpeciesEnum {
    
};
/**
* A constrained set of enumerative values containing the Measurement Method Ontology (MMO) values for assay methods.
*/
export enum AssayMethodEnum {
    
};
/**
* A constrained set of enumerative values containing the BioAssay Ontology (BAO) values for instruments.
*/
export enum InstrumentEnum {
    
};
/**
* A constrained set of enumerative values containing the OMOP values for vital status.
*/
export enum VitalStatusEnum {
    
    /** Showing characteristics of life; displaying signs of life. (NCIt) */
    ALIVE = "OMOP:4230556",
    /** The cessation of life. (NCIt) */
    DEAD = "OMOP:434489",
};
/**
* A constrained set of enumerative values containing the VBO values for vertebrate breeds.
*/
export enum VertebrateBreedEnum {
    
};
/**
* A constrained set of enumerative values containing the OMOP values for visit categories.
*/
export enum VisitCategoryEnum {
    
    /** Person receiving care at a temporary or non-traditional care site established to expand capacity, such as during a public health emergency */
    ALTERNATE_CARE_SITE_ACS = "ALTERNATE_CARE_SITE_ACS",
    /** Person using transportation service for the purpose of initiating one of the other Visits, without a Care Site, within one day, potentially with Providers accompanying the Visit and delivering service */
    AMBULANCE_VISIT = "AMBULANCE_VISIT",
    /** Person visiting a specialized outpatient clinic dedicated to the assessment and management of persistent post-COVID-19 symptoms */
    AMBULATORY_LONG_COVID_CLINIC = "AMBULATORY_LONG_COVID_CLINIC",
    /** Person visiting a Care Site within one day for the purpose of receiving rehabilitative therapy services without overnight admission */
    AMBULATORY_REHABILITATION_VISIT = "AMBULATORY_REHABILITATION_VISIT",
    /** Person visiting ER followed by a subsequent Inpatient Visit, where Emergency department is part of hospital, and transition from the ER to other hospital departments is undefined */
    EMERGENCY_ROOM_AND_INPATIENT_VISIT = "EMERGENCY_ROOM_AND_INPATIENT_VISIT",
    /** Person visiting dedicated healthcare institution for treating emergencies, at a Care Site, within one day, with physicians and Providers permanently available to deliver service around the clock */
    EMERGENCY_ROOM_VISIT = "EMERGENCY_ROOM_VISIT",
    /** Person visiting a Care Site within one day for a routine or preventive health assessment, without an acute presenting complaint */
    HEALTH_EXAMINATION = "HEALTH_EXAMINATION",
    /** Person remaining at home and separated from others for the purpose of containing or managing an infectious or potentially infectious condition */
    HOME_ISOLATION = "HOME_ISOLATION",
    /** Provider visiting Person, without a Care Site, within one day, delivering service */
    HOME_VISIT = "HOME_VISIT",
    /** Person visiting hospital, at a care site, in bed, for duration of more than one day, with physicians and other Providers permanently available to deliver service around the clock */
    INPATIENT_VISIT = "INPATIENT_VISIT",
    /** Person admitted to a specialized hospital unit for more than one day, receiving continuous monitoring and advanced life-support from dedicated Providers */
    INTENSIVE_CARE = "INTENSIVE_CARE",
    /** Person admitted to a hospital and physically separated from other patients to prevent transmission of an infectious or potentially infectious condition */
    ISOLATION_IN_INPATIENT_SETTING = "ISOLATION_IN_INPATIENT_SETTING",
    /** Patient visiting dedicated institution, at a Care Site, within one day, for the purpose of a Measurement. */
    LABORATORY_VISIT = "LABORATORY_VISIT",
    /** Person visiting dedicated institution for reasons of poor health, at a Care Site, long-term or permanently, with no physician but possibly other Providers permanently available to deliver service around the clock */
    NON_HOSPITAL_INSTITUTION_VISIT = "NON_HOSPITAL_INSTITUTION_VISIT",
    /** Person visiting a Provider at a Care Site within one day for evaluation or management of a health concern, without bed or overnight stay */
    OFFICE_VISIT = "OFFICE_VISIT",
    /** Person visiting dedicated ambulatory healthcare institution, at a Care Site, within one day, without bed, with physicians or medical Providers delivering service during Visit */
    OUTPATIENT_VISIT = "OUTPATIENT_VISIT",
    /** Person being monitored or assessed at a Care Site due to potential exposure to or symptoms of a reportable or emerging infectious disease */
    PERSON_UNDER_INVESTIGATION_PUI = "PERSON_UNDER_INVESTIGATION_PUI",
    /** Person visiting pharmacy for dispensing of Drug, at a Care Site, within one day */
    PHARMACY_VISIT = "PHARMACY_VISIT",
    /** Person visiting a clinic for study-specific data collection or other reasons */
    STUDY_SITE_VISIT = "STUDY_SITE_VISIT",
    /** Person receiving goods or services from a non-clinical supplier or durable medical equipment provider, outside of a traditional Care Site encounter */
    SUPPLIER_SERVICE_PROVIDER = "SUPPLIER_SERVICE_PROVIDER",
    /** Patient engages with Provider through communication media */
    TELEHEALTH = "TELEHEALTH",
    /** Visit category is not known, not observed, not recorded, or refused. */
    UNKNOWN = "UNKNOWN",
};
/**
* A constrained set of enumerative values containing the OMOP values for visit provenance.
*/
export enum VisitProvenanceEnum {
    
    /** Case Report Form */
    CASE_REPORT_FORM = "CASE_REPORT_FORM",
    /** Claim */
    CLAIM = "CLAIM",
    /** Claim authorization */
    CLAIM_AUTHORIZATION = "CLAIM_AUTHORIZATION",
    /** Claim discharge record */
    CLAIM_DISCHARGE_RECORD = "CLAIM_DISCHARGE_RECORD",
    /** Claim enrolment record */
    CLAIM_ENROLMENT_RECORD = "CLAIM_ENROLMENT_RECORD",
    /** Cost record */
    COST_RECORD = "COST_RECORD",
    /** Death Certificate */
    DEATH_CERTIFICATE = "DEATH_CERTIFICATE",
    /** Dental claim */
    DENTAL_CLAIM = "DENTAL_CLAIM",
    /** EHR */
    EHR = "EHR",
    /** EHR Pathology report */
    EHR_PATHOLOGY_REPORT = "EHR_PATHOLOGY_REPORT",
    /** EHR administration record */
    EHR_ADMINISTRATION_RECORD = "EHR_ADMINISTRATION_RECORD",
    /** EHR admission note */
    EHR_ADMISSION_NOTE = "EHR_ADMISSION_NOTE",
    /** EHR ancillary report */
    EHR_ANCILLARY_REPORT = "EHR_ANCILLARY_REPORT",
    /** EHR billing record */
    EHR_BILLING_RECORD = "EHR_BILLING_RECORD",
    /** EHR chief complaint */
    EHR_CHIEF_COMPLAINT = "EHR_CHIEF_COMPLAINT",
    /** EHR discharge record */
    EHR_DISCHARGE_RECORD = "EHR_DISCHARGE_RECORD",
    /** EHR discharge summary */
    EHR_DISCHARGE_SUMMARY = "EHR_DISCHARGE_SUMMARY",
    /** EHR dispensing record */
    EHR_DISPENSING_RECORD = "EHR_DISPENSING_RECORD",
    /** EHR emergency room note */
    EHR_EMERGENCY_ROOM_NOTE = "EHR_EMERGENCY_ROOM_NOTE",
    /** EHR encounter record */
    EHR_ENCOUNTER_RECORD = "EHR_ENCOUNTER_RECORD",
    /** EHR episode record */
    EHR_EPISODE_RECORD = "EHR_EPISODE_RECORD",
    /** EHR inpatient note */
    EHR_INPATIENT_NOTE = "EHR_INPATIENT_NOTE",
    /** EHR medication list */
    EHR_MEDICATION_LIST = "EHR_MEDICATION_LIST",
    /** EHR note */
    EHR_NOTE = "EHR_NOTE",
    /** EHR nursing report */
    EHR_NURSING_REPORT = "EHR_NURSING_REPORT",
    /** EHR order */
    EHR_ORDER = "EHR_ORDER",
    /** EHR outpatient note */
    EHR_OUTPATIENT_NOTE = "EHR_OUTPATIENT_NOTE",
    /** EHR physical examination */
    EHR_PHYSICAL_EXAMINATION = "EHR_PHYSICAL_EXAMINATION",
    /** EHR planned dispensing record */
    EHR_PLANNED_DISPENSING_RECORD = "EHR_PLANNED_DISPENSING_RECORD",
    /** EHR prescription */
    EHR_PRESCRIPTION = "EHR_PRESCRIPTION",
    /** EHR prescription issue record */
    EHR_PRESCRIPTION_ISSUE_RECORD = "EHR_PRESCRIPTION_ISSUE_RECORD",
    /** EHR problem list */
    EHR_PROBLEM_LIST = "EHR_PROBLEM_LIST",
    /** EHR radiology report */
    EHR_RADIOLOGY_REPORT = "EHR_RADIOLOGY_REPORT",
    /** EHR referral record */
    EHR_REFERRAL_RECORD = "EHR_REFERRAL_RECORD",
    /** External CDM instance */
    EXTERNAL_CDM_INSTANCE = "EXTERNAL_CDM_INSTANCE",
    /** Facility claim */
    FACILITY_CLAIM = "FACILITY_CLAIM",
    /** Facility claim detail */
    FACILITY_CLAIM_DETAIL = "FACILITY_CLAIM_DETAIL",
    /** Facility claim header */
    FACILITY_CLAIM_HEADER = "FACILITY_CLAIM_HEADER",
    /** Geographic isolation record */
    GEOGRAPHIC_ISOLATION_RECORD = "GEOGRAPHIC_ISOLATION_RECORD",
    /** Government report */
    GOVERNMENT_REPORT = "GOVERNMENT_REPORT",
    /** Health Information Exchange record */
    HEALTH_INFORMATION_EXCHANGE_RECORD = "HEALTH_INFORMATION_EXCHANGE_RECORD",
    /** Health Risk Assessment */
    HEALTH_RISK_ASSESSMENT = "HEALTH_RISK_ASSESSMENT",
    /** Healthcare professional filled survey */
    HEALTHCARE_PROFESSIONAL_FILLED_SURVEY = "HEALTHCARE_PROFESSIONAL_FILLED_SURVEY",
    /** Hospital cost */
    HOSPITAL_COST = "HOSPITAL_COST",
    /** Inpatient claim */
    INPATIENT_CLAIM = "INPATIENT_CLAIM",
    /** Inpatient claim detail */
    INPATIENT_CLAIM_DETAIL = "INPATIENT_CLAIM_DETAIL",
    /** Inpatient claim header */
    INPATIENT_CLAIM_HEADER = "INPATIENT_CLAIM_HEADER",
    /** Lab */
    LAB = "LAB",
    /** Mail order record */
    MAIL_ORDER_RECORD = "MAIL_ORDER_RECORD",
    /** NLP */
    NLP = "NLP",
    /** Outpatient claim */
    OUTPATIENT_CLAIM = "OUTPATIENT_CLAIM",
    /** Outpatient claim detail */
    OUTPATIENT_CLAIM_DETAIL = "OUTPATIENT_CLAIM_DETAIL",
    /** Outpatient claim header */
    OUTPATIENT_CLAIM_HEADER = "OUTPATIENT_CLAIM_HEADER",
    /** Patient filled survey */
    PATIENT_FILLED_SURVEY = "PATIENT_FILLED_SURVEY",
    /** Patient or payer paid record */
    PATIENT_OR_PAYER_PAID_RECORD = "PATIENT_OR_PAYER_PAID_RECORD",
    /** Patient reported cost */
    PATIENT_REPORTED_COST = "PATIENT_REPORTED_COST",
    /** Patient self-report */
    PATIENT_SELF_REPORT = "PATIENT_SELF-REPORT",
    /** Patient self-tested */
    PATIENT_SELF_TESTED = "PATIENT_SELF-TESTED",
    /** Pharmacy claim */
    PHARMACY_CLAIM = "PHARMACY_CLAIM",
    /** Point of care/express lab */
    POINT_OF_CARE_OR_EXPRESS_LAB = "POINT_OF_CARE_OR_EXPRESS_LAB",
    /** Pre-qualification time period */
    PRE_QUALIFICATION_TIME_PERIOD = "PRE-QUALIFICATION_TIME_PERIOD",
    /** Professional claim */
    PROFESSIONAL_CLAIM = "PROFESSIONAL_CLAIM",
    /** Professional claim detail */
    PROFESSIONAL_CLAIM_DETAIL = "PROFESSIONAL_CLAIM_DETAIL",
    /** Professional claim header */
    PROFESSIONAL_CLAIM_HEADER = "PROFESSIONAL_CLAIM_HEADER",
    /** Provider charge list price */
    PROVIDER_CHARGE_LIST_PRICE = "PROVIDER_CHARGE_LIST_PRICE",
    /** Provider financial system */
    PROVIDER_FINANCIAL_SYSTEM = "PROVIDER_FINANCIAL_SYSTEM",
    /** Provider incurred cost record */
    PROVIDER_INCURRED_COST_RECORD = "PROVIDER_INCURRED_COST_RECORD",
    /** Randomization record */
    RANDOMIZATION_RECORD = "RANDOMIZATION_RECORD",
    /** Reference lab */
    REFERENCE_LAB = "REFERENCE_LAB",
    /** Registry */
    REGISTRY = "REGISTRY",
    /** Standard algorithm */
    STANDARD_ALGORITHM = "STANDARD_ALGORITHM",
    /** Standard algorithm from EHR */
    STANDARD_ALGORITHM_FROM_EHR = "STANDARD_ALGORITHM_FROM_EHR",
    /** Standard algorithm from claims */
    STANDARD_ALGORITHM_FROM_CLAIMS = "STANDARD_ALGORITHM_FROM_CLAIMS",
    /** The condition was recorded in a study-related record. */
    STUDY_RECORD = "STUDY_RECORD",
    /** Survey */
    SURVEY = "SURVEY",
    /** US Social Security Death Master File */
    US_SOCIAL_SECURITY_DEATH_MASTER_FILE = "US_SOCIAL_SECURITY_DEATH_MASTER_FILE",
    /** Urgent lab */
    URGENT_LAB = "URGENT_LAB",
    /** Vision claim */
    VISION_CLAIM = "VISION_CLAIM",
};
/**
* A constrained set of enumerative values containing the MONDO values for human diseases.
*/
export enum MondoHumanDiseaseEnum {
    
};
/**
* A constrained set of enumerative values containing the HPO values for phenotypic abnormalities.
*/
export enum HpoPhenotypicAbnormalityEnum {
    
};
/**
* A constrained set of enumerative values containing the Uberon values for anatomic sites.
*/
export enum AnatomicSiteEnum {
    
};
/**
* A constrained set of custom enumerative values for conditions not present in HPO or MONDO.
*/
export enum CustomConditionConceptEnum {
    
    /** Carotid plaque */
    Carotid_plaque = "OMOP:4102124",
    /** Interstitial lung abnormality */
    Interstitial_lung_abnormality = "OMOP:37472817",
};
/**
* A constrained set of enumerative values containing the MONDO values for human diseases, the HPO values for phenotypic abnormalities, and the custom condition concepts.
*/
export enum ConditionConceptEnum {
    
};
/**
* A constrained set of enumerative values containing the OMOP values for provenance.
*/
export enum ProvenanceEnum {
    
    CASE_REPORT_FORM = "CASE_REPORT_FORM",
    CLAIM = "CLAIM",
    CLAIM_AUTHORIZATION = "CLAIM_AUTHORIZATION",
    CLAIM_DISCHARGE_RECORD = "CLAIM_DISCHARGE_RECORD",
    CLAIM_ENROLMENT_RECORD = "CLAIM_ENROLMENT_RECORD",
    COST_RECORD = "COST_RECORD",
    DEATH_CERTIFICATE = "DEATH_CERTIFICATE",
    /** The condition was recorded in a death record, a more general category that includes death certificates but also other types of records of death (e.g. autopsy record, medical examiner report */
    DEATH_RECORD = "DEATH_RECORD",
    DENTAL_CLAIM = "DENTAL_CLAIM",
    EHR = "EHR",
    EHR_ADMINISTRATION_RECORD = "EHR_ADMINISTRATION_RECORD",
    EHR_ADMISSION_NOTE = "EHR_ADMISSION_NOTE",
    EHR_ANCILLARY_REPORT = "EHR_ANCILLARY_REPORT",
    EHR_BILLING_RECORD = "EHR_BILLING_RECORD",
    EHR_CHIEF_COMPLAINT = "EHR_CHIEF_COMPLAINT",
    EHR_DISCHARGE_RECORD = "EHR_DISCHARGE_RECORD",
    EHR_DISCHARGE_SUMMARY = "EHR_DISCHARGE_SUMMARY",
    EHR_DISPENSING_RECORD = "EHR_DISPENSING_RECORD",
    EHR_EMERGENCY_ROOM_NOTE = "EHR_EMERGENCY_ROOM_NOTE",
    EHR_ENCOUNTER_RECORD = "EHR_ENCOUNTER_RECORD",
    EHR_EPISODE_RECORD = "EHR_EPISODE_RECORD",
    EHR_INPATIENT_NOTE = "EHR_INPATIENT_NOTE",
    EHR_MEDICATION_LIST = "EHR_MEDICATION_LIST",
    EHR_NOTE = "EHR_NOTE",
    EHR_NURSING_REPORT = "EHR_NURSING_REPORT",
    EHR_ORDER = "EHR_ORDER",
    EHR_OUTPATIENT_NOTE = "EHR_OUTPATIENT_NOTE",
    EHR_PATHOLOGY_REPORT = "EHR_PATHOLOGY_REPORT",
    EHR_PHYSICAL_EXAMINATION = "EHR_PHYSICAL_EXAMINATION",
    EHR_PLANNED_DISPENSING_RECORD = "EHR_PLANNED_DISPENSING_RECORD",
    EHR_PRESCRIPTION = "EHR_PRESCRIPTION",
    EHR_PRESCRIPTION_ISSUE_RECORD = "EHR_PRESCRIPTION_ISSUE_RECORD",
    EHR_PROBLEM_LIST = "EHR_PROBLEM_LIST",
    EHR_RADIOLOGY_REPORT = "EHR_RADIOLOGY_REPORT",
    EHR_REFERRAL_RECORD = "EHR_REFERRAL_RECORD",
    /** A review of clinical event information that describes a suspected clinical occurrence without applying standardized case-definition criteria or independent physician review. It does not reflect a validated determination of whether the event meets a formal clinical definition. */
    EVENT_REVIEW = "EVENT_REVIEW",
    EXTERNAL_CDM_INSTANCE = "EXTERNAL_CDM_INSTANCE",
    FACILITY_CLAIM = "FACILITY_CLAIM",
    FACILITY_CLAIM_DETAIL = "FACILITY_CLAIM_DETAIL",
    FACILITY_CLAIM_HEADER = "FACILITY_CLAIM_HEADER",
    GEOGRAPHIC_ISOLATION_RECORD = "GEOGRAPHIC_ISOLATION_RECORD",
    GOVERNMENT_REPORT = "GOVERNMENT_REPORT",
    HEALTH_INFORMATION_EXCHANGE_RECORD = "HEALTH_INFORMATION_EXCHANGE_RECORD",
    /** The condition was recorded in a patient's health record. */
    HEALTH_RECORD = "HEALTH_RECORD",
    HEALTH_RISK_ASSESSMENT = "HEALTH_RISK_ASSESSMENT",
    HEALTHCARE_PROFESSIONAL_FILLED_SURVEY = "HEALTHCARE_PROFESSIONAL_FILLED_SURVEY",
    HOSPITAL_COST = "HOSPITAL_COST",
    INFORMANT_INTERVIEW = "INFORMANT_INTERVIEW",
    INPATIENT_CLAIM = "INPATIENT_CLAIM",
    INPATIENT_CLAIM_DETAIL = "INPATIENT_CLAIM_DETAIL",
    INPATIENT_CLAIM_HEADER = "INPATIENT_CLAIM_HEADER",
    LAB = "LAB",
    MAIL_ORDER_RECORD = "MAIL_ORDER_RECORD",
    NLP = "NLP",
    OBITUARY = "OBITUARY",
    OUTPATIENT_CLAIM = "OUTPATIENT_CLAIM",
    OUTPATIENT_CLAIM_DETAIL = "OUTPATIENT_CLAIM_DETAIL",
    OUTPATIENT_CLAIM_HEADER = "OUTPATIENT_CLAIM_HEADER",
    PATIENT_FILLED_SURVEY = "PATIENT_FILLED_SURVEY",
    /** The condition was recorded based on a patient-provided medication report. */
    PATIENT_MEDICATION_REPORT = "PATIENT_MEDICATION_REPORT",
    PATIENT_OR_PAYER_PAID_RECORD = "PATIENT_OR_PAYER_PAID_RECORD",
    PATIENT_REPORTED_COST = "PATIENT_REPORTED_COST",
    PATIENT_SELF_REPORT = "PATIENT_SELF_REPORT",
    /** The condition was recorded based on a patient self-report that was confirmed by a doctor. */
    PATIENT_SELF_REPORT_DR_CONFIRMED = "PATIENT_SELF_REPORT_DR_CONFIRMED",
    PATIENT_SELF_TESTED = "PATIENT_SELF_TESTED",
    PAYER_SYSTEM_RECORD_PAID_PREMIUM = "PAYER_SYSTEM_RECORD_PAID_PREMIUM",
    PAYER_SYSTEM_RECORD_PRIMARY_PAYER = "PAYER_SYSTEM_RECORD_PRIMARY_PAYER",
    PAYER_SYSTEM_RECORD_SECONDARY_PAYER = "PAYER_SYSTEM_RECORD_SECONDARY_PAYER",
    PHARMACY_CLAIM = "PHARMACY_CLAIM",
    /** The condition was recorded following adjudication by one or more physicians. */
    PHYSICIAN_ADJUDICATION = "PHYSICIAN_ADJUDICATION",
    POINT_OF_CARE_OR_EXPRESS_LAB = "POINT_OF_CARE_OR_EXPRESS_LAB",
    PRE_QUALIFICATION_TIME_PERIOD = "PRE_QUALIFICATION_TIME_PERIOD",
    PROFESSIONAL_CLAIM = "PROFESSIONAL_CLAIM",
    PROFESSIONAL_CLAIM_DETAIL = "PROFESSIONAL_CLAIM_DETAIL",
    PROFESSIONAL_CLAIM_HEADER = "PROFESSIONAL_CLAIM_HEADER",
    PROVIDER_CHARGE_LIST_PRICE = "PROVIDER_CHARGE_LIST_PRICE",
    PROVIDER_FINANCIAL_SYSTEM = "PROVIDER_FINANCIAL_SYSTEM",
    PROVIDER_INCURRED_COST_RECORD = "PROVIDER_INCURRED_COST_RECORD",
    RANDOMIZATION_RECORD = "RANDOMIZATION_RECORD",
    REFERENCE_LAB = "REFERENCE_LAB",
    REGISTRY = "REGISTRY",
    STANDARD_ALGORITHM = "STANDARD_ALGORITHM",
    STANDARD_ALGORITHM_FROM_CLAIMS = "STANDARD_ALGORITHM_FROM_CLAIMS",
    STANDARD_ALGORITHM_FROM_EHR = "STANDARD_ALGORITHM_FROM_EHR",
    /** The condition was recorded in a study-related record. */
    STUDY_RECORD = "STUDY_RECORD",
    SURVEY = "SURVEY",
    URGENT_LAB = "URGENT_LAB",
    US_SOCIAL_SECURITY_DEATH_MASTER_FILE = "US_SOCIAL_SECURITY_DEATH_MASTER_FILE",
    VISION_CLAIM = "VISION_CLAIM",
    /** The condition was recorded as a working diagnosis. */
    WORKING_DIAGNOSIS = "WORKING_DIAGNOSIS",
};
/**
* A constrained set of enumerative values indicating whether something is present, absent, or its status is unknown.
*/
export enum StatusEnum {
    
    /** was present in the patient at observation time. */
    PRESENT = "PRESENT",
    /** was absent in the patient at observation time. */
    ABSENT = "ABSENT",
    /** was of unknown status in the patient at observation time. */
    UNKNOWN = "UNKNOWN",
};
/**
* A constrained set of enumerative values indicating whether something is present, absent, historical, or its status is unknown.
*/
export enum HistoricalStatusEnum {
    
};
/**
* Procedure codes from OMOP.
*/
export enum ProcedureConceptEnum {
    
    /** SNOMED coronary angioplasty | Percutaneous transluminal angioplasty of coronary artery using imaging guidance with contrast */
    OMOPCOLON4184832 = "OMOP:4184832",
    /** SNOMED Coronary artery bypass graft */
    OMOPCOLON4336464 = "OMOP:4336464",
    /** SNOMED implantable cardiac pacemaker */
    OMOPCOLON45772840 = "OMOP:45772840",
    /** SNOMED operation on carotid artery */
    OMOPCOLON1242799 = "OMOP:1242799",
    /** SNOMED dilation - action */
    OMOPCOLON4044550 = "OMOP:4044550",
    /** SNOMED revascularization - action */
    OMOPCOLON4178405 = "OMOP:4178405",
    /** SNOMED Fluoroscopy guided percutaneous transluminal balloon angioplasty of artery with contrast | balloon angioplasty */
    OMOPCOLON4174456 = "OMOP:4174456",
    /** SNOMED cardiac catheterization */
    OMOPCOLON4223020 = "OMOP:4223020",
};
/**
* Drug codes from RxNorm.
*/
export enum DrugExposureConceptEnum {
    
};
/**
* Source of drug exposure record
*/
export enum DrugExposureProvenanceEnum {
    
    /** Participant is discharged from an inpatient facility either with the medication or a prescription for the medication */
    AT_DISCHARGE = "AT_DISCHARGE",
    /** Randomized Drug */
    RANDOMIZED_DRUG = "RANDOMIZED_DRUG",
    /** Patient Self-Reported Medication */
    PATIENT_SELF_REPORTED_MEDICATION = "PATIENT_SELF_REPORTED_MEDICATION",
    /** NLP derived */
    NLP_DERIVED = "NLP_DERIVED",
    /** Prescription dispensed in pharmacy */
    PRESCRIPTION_DISPENSED_IN_PHARMACY = "PRESCRIPTION_DISPENSED_IN_PHARMACY",
    /** Physician administered drug (identified from EHR order) */
    PHYSICIAN_ADMINISTERED_DRUG_IDENTIFIED_FROM_EHR_ORDER = "PHYSICIAN_ADMINISTERED_DRUG_IDENTIFIED_FROM_EHR_ORDER",
    /** Dispensed in Outpatient office */
    DISPENSED_IN_OUTPATIENT_OFFICE = "DISPENSED_IN_OUTPATIENT_OFFICE",
    /** Prescription dispensed through mail order */
    PRESCRIPTION_DISPENSED_THROUGH_MAIL_ORDER = "PRESCRIPTION_DISPENSED_THROUGH_MAIL_ORDER",
    /** Prescription written */
    PRESCRIPTION_WRITTEN = "PRESCRIPTION_WRITTEN",
    /** For use when a Participant brings in their medications and an investigator makes a list of medications using the labels */
    PRESCRIPTION_LABEL = "PRESCRIPTION_LABEL",
    /** Medication list entry */
    MEDICATION_LIST_ENTRY = "MEDICATION_LIST_ENTRY",
    /** Physician administered drug (identified as procedure) */
    PHYSICIAN_ADMINISTERED_DRUG_IDENTIFIED_AS_PROCEDURE = "PHYSICIAN_ADMINISTERED_DRUG_IDENTIFIED_AS_PROCEDURE",
    /** Inpatient administration */
    INPATIENT_ADMINISTRATION = "INPATIENT_ADMINISTRATION",
    /** Drug era - 0 days persistence window */
    DRUG_ERA_0_DAYS_PERSISTENCE_WINDOW = "DRUG_ERA_0_DAYS_PERSISTENCE_WINDOW",
    /** Drug era - 30 days persistence window */
    DRUG_ERA_30_DAYS_PERSISTENCE_WINDOW = "DRUG_ERA_30_DAYS_PERSISTENCE_WINDOW",
    /** Physician administered drug (identified from EHR problem list) */
    PHYSICIAN_ADMINISTERED_DRUG_IDENTIFIED_FROM_EHR_PROBLEM_LIST = "PHYSICIAN_ADMINISTERED_DRUG_IDENTIFIED_FROM_EHR_PROBLEM_LIST",
    /** Physician administered drug (identified from referral record) */
    PHYSICIAN_ADMINISTERED_DRUG_IDENTIFIED_FROM_REFERRAL_RECORD = "PHYSICIAN_ADMINISTERED_DRUG_IDENTIFIED_FROM_REFERRAL_RECORD",
    /** Physician administered drug (identified from EHR observation) */
    PHYSICIAN_ADMINISTERED_DRUG_IDENTIFIED_FROM_EHR_OBSERVATION = "PHYSICIAN_ADMINISTERED_DRUG_IDENTIFIED_FROM_EHR_OBSERVATION",
};
/**
* Routes of drug administration.
*/
export enum DrugRouteEnum {
    
    /** Arteriovenous fistula */
    ARTERIOVENOUS_FISTULA = "OMOP:44783786",
    /** Haemodiafiltration */
    HAEMODIAFILTRATION = "OMOP:44801748",
    /** Sublesional */
    SUBLESIONAL = "OMOP:46270168",
    /** Intraneural */
    INTRANEURAL = "OMOP:46272911",
    /** Intramural */
    INTRAMURAL = "OMOP:46272926",
    /** Intracatheter instillation */
    INTRACATHETER_INSTILLATION = "OMOP:605428",
    /** Sublabial */
    SUBLABIAL = "OMOP:600817",
    /** Intra-articular */
    INTRA_ARTICULAR = "OMOP:4006860",
    /** Intradialytic */
    INTRADIALYTIC = "OMOP:618805",
    /** Arteriovenous graft */
    ARTERIOVENOUS_GRAFT = "OMOP:762840",
    /** Otic */
    OTIC = "OMOP:4023156",
    /** Oral */
    ORAL = "OMOP:4132161",
    /** Vaginal */
    VAGINAL = "OMOP:4057765",
    /** Route of administration value */
    ROUTE_OF_ADMINISTRATION_VALUE = "OMOP:4106215",
    /** Gastrostomy */
    GASTROSTOMY = "OMOP:4132254",
    /** Nasogastric */
    NASOGASTRIC = "OMOP:4132711",
    /** Jejunostomy */
    JEJUNOSTOMY = "OMOP:4133177",
    /** Subcutaneous */
    SUBCUTANEOUS = "OMOP:4142048",
    /** Gingival */
    GINGIVAL = "OMOP:4156704",
    /** Intracardiac */
    INTRACARDIAC = "OMOP:4156705",
    /** Intradermal */
    INTRADERMAL = "OMOP:4156706",
    /** Intrapleural */
    INTRAPLEURAL = "OMOP:4156707",
    /** Periarticular */
    PERIARTICULAR = "OMOP:4156708",
    /** Endosinusial */
    ENDOSINUSIAL = "OMOP:4157756",
    /** Intracavernous */
    INTRACAVERNOUS = "OMOP:4157757",
    /** Intralesional */
    INTRALESIONAL = "OMOP:4157758",
    /** Intralymphatic */
    INTRALYMPHATIC = "OMOP:4157759",
    /** Intraocular */
    INTRAOCULAR = "OMOP:4157760",
    /** Perineural */
    PERINEURAL = "OMOP:4157761",
    /** Intracranial */
    INTRACRANIAL = "OMOP:4171079",
    /** Dental */
    DENTAL = "OMOP:4163765",
    /** Intraamniotic */
    INTRAAMNIOTIC = "OMOP:4163767",
    /** Intrabursal */
    INTRABURSAL = "OMOP:4163768",
    /** Intradiscal */
    INTRADISCAL = "OMOP:4163769",
    /** Subconjunctival */
    SUBCONJUNCTIVAL = "OMOP:4163770",
    /** Mucous fistula */
    MUCOUS_FISTULA = "OMOP:4171243",
    /** Intraprostatic */
    INTRAPROSTATIC = "OMOP:4171725",
    /** Intravenous peripheral */
    INTRAVENOUS_PERIPHERAL = "OMOP:4171884",
    /** Periosteal */
    PERIOSTEAL = "OMOP:4171893",
    /** Esophagostomy */
    ESOPHAGOSTOMY = "OMOP:4172191",
    /** Nasoduodenal */
    NASODUODENAL = "OMOP:4172316",
    /** Percutaneous */
    PERCUTANEOUS = "OMOP:4177987",
    /** Suborbital */
    SUBORBITAL = "OMOP:4166865",
    /** Intrathoracic */
    INTRATHORACIC = "OMOP:4167393",
    /** Enteral */
    ENTERAL = "OMOP:4167540",
    /** Intramyometrial */
    INTRAMYOMETRIAL = "OMOP:4168038",
    /** Colostomy */
    COLOSTOMY = "OMOP:4168047",
    /** Intratympanic */
    INTRATYMPANIC = "OMOP:4168656",
    /** Gastro-intestinal stoma */
    GASTRO_INTESTINAL_STOMA = "OMOP:4168665",
    /** Intrapulmonary */
    INTRAPULMONARY = "OMOP:4169270",
    /** Intrasinal */
    INTRASINAL = "OMOP:4169440",
    /** Tumor cavity */
    TUMOR_CAVITY = "OMOP:4169472",
    /** Submucosal */
    SUBMUCOSAL = "OMOP:4169634",
    /** Intraductal */
    INTRADUCTAL = "OMOP:4170083",
    /** Intravenous central */
    INTRAVENOUS_CENTRAL = "OMOP:4170113",
    /** Paravertebral */
    PARAVERTEBRAL = "OMOP:4170267",
    /** Urostomy */
    UROSTOMY = "OMOP:4170435",
    /** Laryngeal */
    LARYNGEAL = "OMOP:4170440",
    /** Surgical cavity */
    SURGICAL_CAVITY = "OMOP:4170771",
    /** Intravenous */
    INTRAVENOUS = "OMOP:4171047",
    /** Intratesticular */
    INTRATESTICULAR = "OMOP:4171067",
    /** Endocervical */
    ENDOCERVICAL = "OMOP:4186831",
    /** Endotracheopulmonary */
    ENDOTRACHEOPULMONARY = "OMOP:4186832",
    /** Extra-amniotic */
    EXTRA_AMNIOTIC = "OMOP:4186833",
    /** Gastroenteral */
    GASTROENTERAL = "OMOP:4186834",
    /** Intracervical */
    INTRACERVICAL = "OMOP:4186835",
    /** Intracoronary */
    INTRACORONARY = "OMOP:4186836",
    /** Intrasternal */
    INTRASTERNAL = "OMOP:4186837",
    /** Intravesical */
    INTRAVESICAL = "OMOP:4186838",
    /** Oromucosal */
    OROMUCOSAL = "OMOP:4186839",
    /** Caudal */
    CAUDAL = "OMOP:4220455",
    /** Buccal */
    BUCCAL = "OMOP:4181897",
    /** Ophthalmic */
    OPHTHALMIC = "OMOP:4184451",
    /** Body cavity */
    BODY_CAVITY = "OMOP:4222254",
    /** Intraosseous */
    INTRAOSSEOUS = "OMOP:4213522",
    /** Intraventricular route - cardiac */
    INTRAVENTRICULAR_ROUTE_CARDIAC = "OMOP:4222259",
    /** Intrabiliary */
    INTRABILIARY = "OMOP:4223965",
    /** Intracerebroventricular */
    INTRACEREBROVENTRICULAR = "OMOP:4224886",
    /** Intrathecal */
    INTRATHECAL = "OMOP:4217202",
    /** Epidural */
    EPIDURAL = "OMOP:4225555",
    /** Intratracheal */
    INTRATRACHEAL = "OMOP:4229543",
    /** Urethral */
    URETHRAL = "OMOP:4233974",
    /** Transmucosal */
    TRANSMUCOSAL = "OMOP:4232601",
    /** Transdermal */
    TRANSDERMAL = "OMOP:4262099",
    /** Intra-arterial */
    INTRA_ARTERIAL = "OMOP:4240824",
    /** Intraperitoneal */
    INTRAPERITONEAL = "OMOP:4243022",
    /** Intramedullary */
    INTRAMEDULLARY = "OMOP:4246511",
    /** Intrauterine */
    INTRAUTERINE = "OMOP:4269621",
    /** Nasal */
    NASAL = "OMOP:4262914",
    /** Topical */
    TOPICAL = "OMOP:4263689",
    /** Rectal */
    RECTAL = "OMOP:4290759",
    /** Sublingual */
    SUBLINGUAL = "OMOP:4292110",
    /** Intraluminal */
    INTRALUMINAL = "OMOP:4292410",
    /** Transcervical */
    TRANSCERVICAL = "OMOP:4304730",
    /** Intraabdominal */
    INTRAABDOMINAL = "OMOP:4304882",
    /** Transurethral */
    TRANSURETHRAL = "OMOP:4305382",
    /** Peritendinous */
    PERITENDINOUS = "OMOP:4305564",
    /** Ileostomy */
    ILEOSTOMY = "OMOP:4305679",
    /** Intracorneal */
    INTRACORNEAL = "OMOP:4305690",
    /** Nasojejunal */
    NASOJEJUNAL = "OMOP:4305834",
    /** Intracisternal */
    INTRACISTERNAL = "OMOP:4305993",
    /** Subgingival */
    SUBGINGIVAL = "OMOP:4306649",
    /** Intraovarian */
    INTRAOVARIAN = "OMOP:4306657",
    /** Interstitial */
    INTERSTITIAL = "OMOP:4327128",
    /** Intrasynovial */
    INTRASYNOVIAL = "OMOP:4302352",
    /** Intraduodenal */
    INTRADUODENAL = "OMOP:4302354",
    /** Subtendinous */
    SUBTENDINOUS = "OMOP:4302493",
    /** Intramuscular */
    INTRAMUSCULAR = "OMOP:4302612",
    /** Intravitreal */
    INTRAVITREAL = "OMOP:4302785",
    /** Intraspinal */
    INTRASPINAL = "OMOP:4302788",
    /** Intrabronchial */
    INTRABRONCHIAL = "OMOP:4303263",
    /** Oropharyngeal */
    OROPHARYNGEAL = "OMOP:4303277",
    /** Intracameral */
    INTRACAMERAL = "OMOP:4303409",
    /** Paracervical */
    PARACERVICAL = "OMOP:4303515",
    /** Periurethral */
    PERIURETHRAL = "OMOP:4303646",
    /** Intracoronal */
    INTRACORONAL = "OMOP:4303667",
    /** Retrobulbar */
    RETROBULBAR = "OMOP:4303673",
    /** Intracartilaginous */
    INTRACARTILAGINOUS = "OMOP:4303676",
    /** Orogastric */
    OROGASTRIC = "OMOP:4303795",
    /** Intratendinous */
    INTRATENDINOUS = "OMOP:4303939",
    /** Peribulbar */
    PERIBULBAR = "OMOP:4304274",
    /** Fistula */
    FISTULA = "OMOP:4304277",
    /** Surgical drain */
    SURGICAL_DRAIN = "OMOP:4304412",
    /** Ureteral */
    URETERAL = "OMOP:4304571",
    /** Epilesional */
    EPILESIONAL = "OMOP:35608078",
    /** Extracorporeal hemodialysis */
    EXTRACORPOREAL_HEMODIALYSIS = "OMOP:35624178",
    /** Suprachoroidal */
    SUPRACHOROIDAL = "OMOP:37174548",
    /** Extracorporeal */
    EXTRACORPOREAL = "OMOP:37018288",
    /** Intracorporus cavernosum */
    INTRACORPORUS_CAVERNOSUM = "OMOP:37174549",
    /** Intraglandular */
    INTRAGLANDULAR = "OMOP:37207460",
    /** Intracholangiopancreatic */
    INTRACHOLANGIOPANCREATIC = "OMOP:37207461",
    /** Intraportal */
    INTRAPORTAL = "OMOP:37207462",
    /** Peritumoral */
    PERITUMORAL = "OMOP:37207463",
    /** Posterior juxtascleral */
    POSTERIOR_JUXTASCLERAL = "OMOP:37207464",
    /** Subretinal */
    SUBRETINAL = "OMOP:37207465",
    /** Infiltration */
    INFILTRATION = "OMOP:37397638",
    /** Transendocardial */
    TRANSENDOCARDIAL = "OMOP:40487850",
    /** Transplacental */
    TRANSPLACENTAL = "OMOP:40487858",
    /** Intraepidermal */
    INTRAEPIDERMAL = "OMOP:40487983",
    /** Intracerebral */
    INTRACEREBRAL = "OMOP:40488317",
    /** Intrajejunal */
    INTRAJEJUNAL = "OMOP:40489989",
    /** Intracolonic */
    INTRACOLONIC = "OMOP:40489990",
    /** Cutaneous */
    CUTANEOUS = "OMOP:40490507",
    /** Intraileal */
    INTRAILEAL = "OMOP:40490837",
    /** Periodontal */
    PERIODONTAL = "OMOP:40490866",
    /** Peridural */
    PERIDURAL = "OMOP:40490896",
    /** Lower respiratory tract */
    LOWER_RESPIRATORY_TRACT = "OMOP:40490898",
    /** Intramammary */
    INTRAMAMMARY = "OMOP:40491321",
    /** Intratumor */
    INTRATUMOR = "OMOP:40491322",
    /** Transtympanic */
    TRANSTYMPANIC = "OMOP:40491830",
    /** Transtracheal */
    TRANSTRACHEAL = "OMOP:40491832",
    /** Intraesophageal */
    INTRAESOPHAGEAL = "OMOP:40492284",
    /** Intragingival */
    INTRAGINGIVAL = "OMOP:40492286",
    /** Intravascular */
    INTRAVASCULAR = "OMOP:40492287",
    /** Intradural */
    INTRADURAL = "OMOP:40492288",
    /** Intrameningeal */
    INTRAMENINGEAL = "OMOP:40492300",
    /** Intragastric */
    INTRAGASTRIC = "OMOP:40492301",
    /** Intrapericardial */
    INTRAPERICARDIAL = "OMOP:40492305",
    /** Intralingual */
    INTRALINGUAL = "OMOP:40493227",
    /** Respiratory tract */
    RESPIRATORY_TRACT = "OMOP:40486069",
    /** Intrahepatic */
    INTRAHEPATIC = "OMOP:40493258",
    /** Conjunctival */
    CONJUNCTIVAL = "OMOP:40486444",
    /** Intraepicardial */
    INTRAEPICARDIAL = "OMOP:40487473",
    /** Digestive tract */
    DIGESTIVE_TRACT = "OMOP:40487501",
    /** Ocular */
    OCULAR = "OMOP:40549429",
};
/**
* Device codes from SNOMED.
*/
export enum DeviceExposureConceptEnum {
    
};
/**
* Source of device exposure record
*/
export enum DeviceExposureProvenanceEnum {
    
    /** Case Report Form */
    CASE_REPORT_FORM = "CASE_REPORT_FORM",
    /** Claim */
    CLAIM = "CLAIM",
    /** Claim authorization */
    CLAIM_AUTHORIZATION = "CLAIM_AUTHORIZATION",
    /** Claim discharge record */
    CLAIM_DISCHARGE_RECORD = "CLAIM_DISCHARGE_RECORD",
    /** Claim enrolment record */
    CLAIM_ENROLMENT_RECORD = "CLAIM_ENROLMENT_RECORD",
    /** Cost record */
    COST_RECORD = "COST_RECORD",
    /** Death Certificate */
    DEATH_CERTIFICATE = "DEATH_CERTIFICATE",
    /** Dental claim */
    DENTAL_CLAIM = "DENTAL_CLAIM",
    /** EHR */
    EHR = "EHR",
    /** EHR administration record */
    EHR_ADMINISTRATION_RECORD = "EHR_ADMINISTRATION_RECORD",
    /** EHR admission note */
    EHR_ADMISSION_NOTE = "EHR_ADMISSION_NOTE",
    /** EHR ancillary report */
    EHR_ANCILLARY_REPORT = "EHR_ANCILLARY_REPORT",
    /** EHR billing record */
    EHR_BILLING_RECORD = "EHR_BILLING_RECORD",
    /** EHR chief complaint */
    EHR_CHIEF_COMPLAINT = "EHR_CHIEF_COMPLAINT",
    /** EHR discharge record */
    EHR_DISCHARGE_RECORD = "EHR_DISCHARGE_RECORD",
    /** EHR discharge summary */
    EHR_DISCHARGE_SUMMARY = "EHR_DISCHARGE_SUMMARY",
    /** EHR dispensing record */
    EHR_DISPENSING_RECORD = "EHR_DISPENSING_RECORD",
    /** EHR emergency room note */
    EHR_EMERGENCY_ROOM_NOTE = "EHR_EMERGENCY_ROOM_NOTE",
    /** EHR encounter record */
    EHR_ENCOUNTER_RECORD = "EHR_ENCOUNTER_RECORD",
    /** EHR episode record */
    EHR_EPISODE_RECORD = "EHR_EPISODE_RECORD",
    /** EHR inpatient note */
    EHR_INPATIENT_NOTE = "EHR_INPATIENT_NOTE",
    /** EHR medication list */
    EHR_MEDICATION_LIST = "EHR_MEDICATION_LIST",
    /** EHR note */
    EHR_NOTE = "EHR_NOTE",
    /** EHR nursing report */
    EHR_NURSING_REPORT = "EHR_NURSING_REPORT",
    /** EHR order */
    EHR_ORDER = "EHR_ORDER",
    /** EHR outpatient note */
    EHR_OUTPATIENT_NOTE = "EHR_OUTPATIENT_NOTE",
    /** EHR Pathology report */
    EHR_PATHOLOGY_REPORT = "EHR_PATHOLOGY_REPORT",
    /** EHR physical examination */
    EHR_PHYSICAL_EXAMINATION = "EHR_PHYSICAL_EXAMINATION",
    /** EHR planned dispensing record */
    EHR_PLANNED_DISPENSING_RECORD = "EHR_PLANNED_DISPENSING_RECORD",
    /** EHR prescription */
    EHR_PRESCRIPTION = "EHR_PRESCRIPTION",
    /** EHR prescription issue record */
    EHR_PRESCRIPTION_ISSUE_RECORD = "EHR_PRESCRIPTION_ISSUE_RECORD",
    /** EHR problem list */
    EHR_PROBLEM_LIST = "EHR_PROBLEM_LIST",
    /** EHR radiology report */
    EHR_RADIOLOGY_REPORT = "EHR_RADIOLOGY_REPORT",
    /** EHR referral record */
    EHR_REFERRAL_RECORD = "EHR_REFERRAL_RECORD",
    /** External CDM instance */
    EXTERNAL_CDM_INSTANCE = "EXTERNAL_CDM_INSTANCE",
    /** Facility claim */
    FACILITY_CLAIM = "FACILITY_CLAIM",
    /** Facility claim detail */
    FACILITY_CLAIM_DETAIL = "FACILITY_CLAIM_DETAIL",
    /** Facility claim header */
    FACILITY_CLAIM_HEADER = "FACILITY_CLAIM_HEADER",
    /** Geographic isolation record */
    GEOGRAPHIC_ISOLATION_RECORD = "GEOGRAPHIC_ISOLATION_RECORD",
    /** Government report */
    GOVERNMENT_REPORT = "GOVERNMENT_REPORT",
    /** Health Information Exchange record */
    HEALTH_INFORMATION_EXCHANGE_RECORD = "HEALTH_INFORMATION_EXCHANGE_RECORD",
    /** Health Risk Assessment */
    HEALTH_RISK_ASSESSMENT = "HEALTH_RISK_ASSESSMENT",
    /** Healthcare professional filled survey */
    HEALTHCARE_PROFESSIONAL_FILLED_SURVEY = "HEALTHCARE_PROFESSIONAL_FILLED_SURVEY",
    /** Hospital cost */
    HOSPITAL_COST = "HOSPITAL_COST",
    /** Inpatient claim */
    INPATIENT_CLAIM = "INPATIENT_CLAIM",
    /** Inpatient claim detail */
    INPATIENT_CLAIM_DETAIL = "INPATIENT_CLAIM_DETAIL",
    /** Inpatient claim header */
    INPATIENT_CLAIM_HEADER = "INPATIENT_CLAIM_HEADER",
    /** Lab */
    LAB = "LAB",
    /** Mail order record */
    MAIL_ORDER_RECORD = "MAIL_ORDER_RECORD",
    /** NLP */
    NLP = "NLP",
    /** Outpatient claim */
    OUTPATIENT_CLAIM = "OUTPATIENT_CLAIM",
    /** Outpatient claim detail */
    OUTPATIENT_CLAIM_DETAIL = "OUTPATIENT_CLAIM_DETAIL",
    /** Outpatient claim header */
    OUTPATIENT_CLAIM_HEADER = "OUTPATIENT_CLAIM_HEADER",
    /** Patient filled survey */
    PATIENT_FILLED_SURVEY = "PATIENT_FILLED_SURVEY",
    /** Patient or payer paid record */
    PATIENT_OR_PAYER_PAID_RECORD = "PATIENT_OR_PAYER_PAID_RECORD",
    /** Patient reported cost */
    PATIENT_REPORTED_COST = "PATIENT_REPORTED_COST",
    /** Patient self-report */
    PATIENT_SELF_REPORT = "PATIENT_SELF-REPORT",
    /** Patient self-tested */
    PATIENT_SELF_TESTED = "PATIENT_SELF_TESTED",
    /** Payer system record (paid premium) */
    PAYER_SYSTEM_RECORD_PAID_PREMIUM = "PAYER_SYSTEM_RECORD_PAID_PREMIUM",
    /** Payer system record (primary payer) */
    PAYER_SYSTEM_RECORD_PRIMARY_PAYER = "PAYER_SYSTEM_RECORD_PRIMARY_PAYER",
    /** Payer system record (secondary payer) */
    PAYER_SYSTEM_RECORD_SECONDARY_PAYER = "PAYER_SYSTEM_RECORD_SECONDARY_PAYER",
    /** Pharmacy claim */
    PHARMACY_CLAIM = "PHARMACY_CLAIM",
    /** Point of care/express lab */
    POINT_OF_CARE_EXPRESS_LAB = "POINT_OF_CARE_EXPRESS_LAB",
    /** Pre-qualification time period */
    PRE_QUALIFICATION_TIME_PERIOD = "PRE_QUALIFICATION_TIME_PERIOD",
    /** Professional claim */
    PROFESSIONAL_CLAIM = "PROFESSIONAL_CLAIM",
    /** Professional claim detail */
    PROFESSIONAL_CLAIM_DETAIL = "PROFESSIONAL_CLAIM_DETAIL",
    /** Professional claim header */
    PROFESSIONAL_CLAIM_HEADER = "PROFESSIONAL_CLAIM_HEADER",
    /** Provider charge list price */
    PROVIDER_CHARGE_LIST_PRICE = "PROVIDER_CHARGE_LIST_PRICE",
    /** Provider financial system */
    PROVIDER_FINANCIAL_SYSTEM = "PROVIDER_FINANCIAL_SYSTEM",
    /** Provider incurred cost record */
    PROVIDER_INCURRED_COST_RECORD = "PROVIDER_INCURRED_COST_RECORD",
    /** Randomization record */
    RANDOMIZATION_RECORD = "RANDOMIZATION_RECORD",
    /** Reference lab */
    REFERENCE_LAB = "REFERENCE_LAB",
    /** Registry */
    REGISTRY = "REGISTRY",
    /** Standard algorithm */
    STANDARD_ALGORITHM = "STANDARD_ALGORITHM",
    /** Standard algorithm from claims */
    STANDARD_ALGORITHM_FROM_CLAIMS = "STANDARD_ALGORITHM_FROM_CLAIMS",
    /** Standard algorithm from EHR */
    STANDARD_ALGORITHM_FROM_EHR = "STANDARD_ALGORITHM_FROM_EHR",
    /** Survey */
    SURVEY = "SURVEY",
    /** Urgent lab */
    URGENT_LAB = "URGENT_LAB",
    /** US Social Security Death Master File */
    US_SOCIAL_SECURITY_DEATH_MASTER_FILE = "US_SOCIAL_SECURITY_DEATH_MASTER_FILE",
    /** Vision claim */
    VISION_CLAIM = "VISION_CLAIM",
};
/**
* A high-level type of specimen, based on its derivation provenance (i.e. how far removed it is from the original sample extracted from a source).
*/
export enum SpecimenTypeEnum {
    
    /** A specimen that results from the division of some parent specimen into equal amounts for downstream analysis. */
    ALIQUOT = "ALIQUOT",
    /** A specimen generated through the extraction of a specified class of substance/chemical (e.g. DNA, RNA, protein) from a parent specimen, which is stored in solution as an analyte. */
    ANALYTE = "ANALYTE",
    /** A specimen representing the material that was directly collected from a subject (i.e. not generated through portioning, aliquoting, or analyte extraction from an existing specimen). */
    FRESH_SPECIMEN = "FRESH_SPECIMEN",
    /** A physical sub-part taken from an existing specimen. */
    PORTION = "PORTION",
    /** A specimen that is mounted on a slide or coverslip for microscopic analysis. */
    SLIDE = "SLIDE",
};
/**
* The type of molecular analyte extracted or derived from a specimen.
*/
export enum AnalyteTypeEnum {
    
    /** Formalin-Fixed Paraffin-Embedded DNA */
    FFPE_DNA = "FFPE_DNA",
    /** Repli-G (Qiagen) DNA */
    REPLI_G_QIAGEN_DNA = "REPLI_G_QIAGEN_DNA",
    /** GenomePlex Rubicon Amplified DNA */
    GENOME_PLEX_RUBICON_AMPLIFIED_DNA = "GENOME_PLEX_RUBICON_AMPLIFIED_DNA",
    /** Total Ribonucleic Acid */
    TOTAL_RNA = "TOTAL_RNA",
    /** Repli-G X (Qiagen) DNA */
    REPLI_G_X_QIAGEN_DNA = "REPLI_G_X_QIAGEN_DNA",
    /** Ribonucleic Acid */
    RNA = "RNA",
    /** Repli-G Pooled (Qiagen) DNA */
    REPLI_G_POOLED_QIAGEN_DNA = "REPLI_G_POOLED_QIAGEN_DNA",
    /** DNA */
    DNA = "DNA",
    /** Normal Epstein-Barr Virus Immortalization */
    EBV_IMMORTALIZED_NORMAL = "EBV_IMMORTALIZED_NORMAL",
    /** Formalin-Fixed Paraffin-Embedded RNA */
    FFPE_RNA = "FFPE_RNA",
    /** Protein */
    PROTEIN = "PROTEIN",
    /** Nuclei RNA */
    NUCLEI_RNA = "NUCLEI_RNA",
    /** Cell-free DNA */
    CFDNA = "CFDNA",
};
/**
* The type of biological source material a specimen represents.
*/
export enum SourceMaterialTypeEnum {
    
    /** A metastatic tumor sample collected in addition to a previously collected metastatic specimen. */
    ADDITIONAL_METASTATIC = "ADDITIONAL_METASTATIC",
    /** A new primary tumor sample collected in addition to a previously collected primary specimen. */
    ADDITIONAL_NEW_PRIMARY = "ADDITIONAL_NEW_PRIMARY",
    /** Tissue derived from a non-cancerous tumor that does not invade nearby tissue or metastasize. */
    BENIGN_NEOPLASMS = "BENIGN_NEOPLASMS",
    /** Cancerous cells isolated from bone marrow as part of a blood-derived cancer sample. */
    BLOOD_DERIVED_CANCER_BONE_MARROW = "BLOOD_DERIVED_CANCER_BONE_MARROW",
    /** Cancerous cells isolated from bone marrow following therapeutic intervention. */
    BLOOD_DERIVED_CANCER_BONE_MARROW_POST_TREATMENT = "BLOOD_DERIVED_CANCER_BONE_MARROW_POST_TREATMENT",
    /** Cancerous cells isolated from peripheral blood as part of a blood-derived cancer sample. */
    BLOOD_DERIVED_CANCER_PERIPHERAL_BLOOD = "BLOOD_DERIVED_CANCER_PERIPHERAL_BLOOD",
    /** Cancerous cells isolated from peripheral blood following therapeutic intervention. */
    BLOOD_DERIVED_CANCER_PERIPHERAL_BLOOD_POST_TREATMENT = "BLOOD_DERIVED_CANCER_PERIPHERAL_BLOOD_POST_TREATMENT",
    /** Tumor-derived material, such as circulating tumor DNA or cells, extracted from a blood sample. */
    BLOOD_DERIVED_LIQUID_BIOPSY = "BLOOD_DERIVED_LIQUID_BIOPSY",
    /** Non-cancerous blood sample used as a normal reference for genomic or molecular analyses. */
    BLOOD_DERIVED_NORMAL = "BLOOD_DERIVED_NORMAL",
    /** Non-cancerous bone marrow sample used as a normal reference for genomic or molecular analyses. */
    BONE_MARROW_NORMAL = "BONE_MARROW_NORMAL",
    /** Normal cells collected from the inner cheek mucosa, typically used as a germline reference. */
    BUCCAL_CELL_NORMAL = "BUCCAL_CELL_NORMAL",
    /** Tumor tissue derived from a xenograft model that was originally established from a cultured cell line. */
    CELL_LINE_DERIVED_XENOGRAFT_TISSUE = "CELL_LINE_DERIVED_XENOGRAFT_TISSUE",
    /** Immortalized cells grown in culture, derived from tumor or normal tissue for experimental use. */
    CELL_LINES = "CELL_LINES",
    /** A reference material used to validate or calibrate laboratory assays and analytical processes. */
    CONTROL_ANALYTE = "CONTROL_ANALYTE",
    /** Deoxyribonucleic acid extracted from a biological sample for genomic analysis. */
    DNA = "DNA",
    /** Normal B-lymphocytes immortalized by Epstein-Barr virus transformation, used as a germline reference. */
    EBV_IMMORTALIZED_NORMAL = "EBV_IMMORTALIZED_NORMAL",
    /** A cancer model, such as an organoid or cell line, that has been propagated or expanded from a next-generation model system. */
    EXPANDED_NEXT_GENERATION_CANCER_MODEL = "EXPANDED_NEXT_GENERATION_CANCER_MODEL",
    /** Formalin-fixed paraffin-embedded tissue from a recurrent tumor, preserved for histological or molecular analysis. */
    FFPE_RECURRENT = "FFPE_RECURRENT",
    /** Thin sections cut from formalin-fixed paraffin-embedded tissue blocks for nucleic acid or protein extraction. */
    FFPE_SCROLLS = "FFPE_SCROLLS",
    /** Normal fibroblast cells isolated from bone marrow, used as a non-cancerous reference. */
    FIBROBLASTS_FROM_BONE_MARROW_NORMAL = "FIBROBLASTS_FROM_BONE_MARROW_NORMAL",
    /** White blood cells of the granulocyte lineage isolated from blood, often used as a normal germline reference. */
    GRANULOCYTES = "GRANULOCYTES",
    /** Primary tumor cells taken directly from a human subject without prior in vitro expansion. */
    HUMAN_TUMOR_ORIGINAL_CELLS = "HUMAN_TUMOR_ORIGINAL_CELLS",
    /** Tissue from a neoplasm that has not yet invaded surrounding tissue, representing an early-stage malignancy. */
    IN_SITU_NEOPLASMS = "IN_SITU_NEOPLASMS",
    /** Non-cancerous lymphoid tissue used as a normal reference for genomic or molecular analyses. */
    LYMPHOID_NORMAL = "LYMPHOID_NORMAL",
    /** Tumor tissue collected from a site distant from the primary tumor, representing metastatic disease. */
    METASTATIC = "METASTATIC",
    /** A cell culture sample containing both adherent and suspension cell populations. */
    MIXED_ADHERENT_SUSPENSION = "MIXED_ADHERENT_SUSPENSION",
    /** Normal mononuclear cells isolated from bone marrow, used as a non-cancerous reference. */
    MONONUCLEAR_CELLS_FROM_BONE_MARROW_NORMAL = "MONONUCLEAR_CELLS_FROM_BONE_MARROW_NORMAL",
    /** Tissue from a neoplasm whose malignant potential cannot be determined based on available information. */
    NEOPLASMS_OF_UNCERTAIN_AND_UNKNOWN_BEHAVIOR = "NEOPLASMS_OF_UNCERTAIN_AND_UNKNOWN_BEHAVIOR",
    /** A modern in vitro or in vivo cancer model, such as a patient-derived organoid or xenograft, that recapitulates tumor biology. */
    NEXT_GENERATION_CANCER_MODEL = "NEXT_GENERATION_CANCER_MODEL",
    /** Histologically normal tissue collected from a site adjacent to a tumor, used as a local reference. */
    NORMAL_ADJACENT_TISSUE = "NORMAL_ADJACENT_TISSUE",
    /** A sample that was not obtained because collection was prohibited by consent, regulation, or protocol. */
    NOT_ALLOWED_TO_COLLECT = "NOT_ALLOWED_TO_COLLECT",
    /** The source material type was not documented or reported for this sample. */
    NOT_REPORTED = "NOT_REPORTED",
    /** Fluid collected from the pleural cavity, which may contain tumor cells in the context of malignancy. */
    PLEURAL_EFFUSION = "PLEURAL_EFFUSION",
    /** Tumor tissue collected after the administration of neoadjuvant (pre-surgical) therapy. */
    POST_NEOADJUVANT_THERAPY = "POST_NEOADJUVANT_THERAPY",
    /** The initial cancerous bone marrow sample collected from a patient with a blood-derived malignancy. */
    PRIMARY_BLOOD_DERIVED_CANCER_BONE_MARROW = "PRIMARY_BLOOD_DERIVED_CANCER_BONE_MARROW",
    /** The initial cancerous peripheral blood sample collected from a patient with a blood-derived malignancy. */
    PRIMARY_BLOOD_DERIVED_CANCER_PERIPHERAL_BLOOD = "PRIMARY_BLOOD_DERIVED_CANCER_PERIPHERAL_BLOOD",
    /** Tissue collected from the original site of tumor origin, prior to any metastatic spread. */
    PRIMARY_TUMOR = "PRIMARY_TUMOR",
    /** Tumor tissue derived from a first-generation xenograft established directly from a patient sample. */
    PRIMARY_XENOGRAFT_TISSUE = "PRIMARY_XENOGRAFT_TISSUE",
    /** Cancerous bone marrow sample collected at the time of disease recurrence in a blood-derived malignancy. */
    RECURRENT_BLOOD_DERIVED_CANCER_BONE_MARROW = "RECURRENT_BLOOD_DERIVED_CANCER_BONE_MARROW",
    /** Cancerous peripheral blood sample collected at the time of disease recurrence in a blood-derived malignancy. */
    RECURRENT_BLOOD_DERIVED_CANCER_PERIPHERAL_BLOOD = "RECURRENT_BLOOD_DERIVED_CANCER_PERIPHERAL_BLOOD",
    /** Tumor tissue collected following disease recurrence after prior treatment or remission. */
    RECURRENT_TUMOR = "RECURRENT_TUMOR",
    /** Ribonucleic acid extracted from a biological sample for transcriptomic or gene expression analysis. */
    RNA = "RNA",
    /** Saliva collected as a non-invasive source of DNA or other biological material, typically for germline analysis. */
    SALIVA = "SALIVA",
    /** Prepared microscopy slides containing tissue or cell specimens for histological or molecular examination. */
    SLIDES = "SLIDES",
    /** Non-cancerous solid tissue used as a normal reference for genomic or molecular analyses. */
    SOLID_TISSUE_NORMAL = "SOLID_TISSUE_NORMAL",
    /** The complete RNA complement extracted from a sample, including messenger, ribosomal, and non-coding RNA species. */
    TOTAL_RNA = "TOTAL_RNA",
    /** Tissue derived from a malignant neoplasm, used broadly when more specific tumor classification is not specified. */
    TUMOR = "TUMOR",
    /** Histologically normal tissue adjacent to a tumor, collected after completion of neoadjuvant therapy. */
    TUMOR_ADJACENT_NORMAL_POST_NEOADJUVANT_THERAPY = "TUMOR_ADJACENT_NORMAL_POST_NEOADJUVANT_THERAPY",
    /** The source material type is not known or could not be determined for this sample. */
    UNKNOWN = "UNKNOWN",
    /** Tumor tissue derived from a xenograft model in which human tumor cells are propagated in an animal host. */
    XENOGRAFT_TISSUE = "XENOGRAFT_TISSUE",
};
/**
* The location in a parent specimen from which a section/portion was excised.
*/
export enum SectionLocationEnum {
    
    /** The part of a specimen designated as its 'bottom' based on specified orientation criteria. */
    BOTTOM = "BOTTOM",
    /** The part of a specimen designated as its 'top' based on specified orientation criteria. */
    TOP = "TOP",
    /** An unknown location on a specimen. */
    UNKNOWN = "UNKNOWN",
};
/**
* The high-level type of activity through which the specimen was generated (i.e. via collection from the original source, or via derivation from an existing specimen)
*/
export enum SpecimenCreationActivityTypeEnum {
    
    /** An activity that collects an initial sample directly from a subject / source. */
    COLLECTION_FROM_SOURCE = "COLLECTION_FROM_SOURCE",
    /** An activity that derives a new specimen from an existing one. */
    DERIVATION_FROM_SPECIMEN = "DERIVATION_FROM_SPECIMEN",
};
/**
* The method or procedure by which a specimen was collected.
*/
export enum SpecimenCollectionMethodType {
    
    /** Surgical removal of one or both testicles, typically performed to treat testicular cancer or as part of prostate cancer management. */
    ORCHIECTOMY = "ORCHIECTOMY",
    /** Surgical removal of one or more metastatic tumor deposits that have spread from a primary cancer site to distant organs or tissues. */
    METASTASECTOMY = "METASTASECTOMY",
    /** Post-mortem surgical examination of a body to determine cause of death and collect tissue specimens for pathological analysis. */
    AUTOPSY = "AUTOPSY",
    /** The method of specimen collection performed is not known. */
    UNKNOWN = "UNKNOWN",
    /** Collection of fluid or semi-solid material by suction through a needle or syringe from a body cavity or tissue mass. */
    ASPIRATE = "ASPIRATE",
    /** Surgical removal of the right portion of the colon, including the cecum, ascending colon, and part of the transverse colon. */
    RIGHT_HEMICOLECTOMY = "RIGHT_HEMICOLECTOMY",
    /** Surgical procedure in which a portion of a suspicious lesion or tumor is cut out for pathological examination, leaving the remainder in place. */
    INCISIONAL_BIOPSY = "INCISIONAL_BIOPSY",
    /** Collection of a blood sample via venipuncture for laboratory analysis or biospecimen banking. */
    BLOOD_DRAW = "BLOOD_DRAW",
    /** Washing of the peritoneal cavity with fluid, which is then collected and analyzed for the presence of malignant cells or other diagnostic information. */
    PERITONEAL_LAVAGE = "PERITONEAL_LAVAGE",
    /** Complete surgical removal of the prostate gland and surrounding tissues through a traditional open abdominal or perineal incision. */
    OPEN_RADICAL_PROSTATECTOMY = "OPEN_RADICAL_PROSTATECTOMY",
    /** Surgical removal of the rectum, anus, and surrounding tissue via both abdominal and perineal incisions, typically resulting in a permanent colostomy. */
    ABDOMINO_PERINEAL_RESECTION_OF_RECTUM = "ABDOMINO_PERINEAL_RESECTION_OF_RECTUM",
    /** Surgical removal of one or both fallopian tubes, often performed to treat or reduce risk of ovarian or tubal cancer. */
    SALPINGECTOMY = "SALPINGECTOMY",
    /** Surgical excision of a rectal tumor through an endoscopic or transanal approach without requiring an external incision. */
    ENDO_RECTAL_TUMOR_RESECTION = "ENDO_RECTAL_TUMOR_RESECTION",
    /** Removal of a small sample of tissue or cells from the body for microscopic examination and pathological diagnosis. */
    BIOPSY = "BIOPSY",
    /** Surgical removal of one or both ovaries along with the corresponding fallopian tube(s), performed to treat or prevent gynecologic cancers. */
    SALPINGO_OOPHORECTOMY = "SALPINGO_OOPHORECTOMY",
    /** Specimen collection was not permitted due to regulatory, ethical, institutional, or patient consent restrictions. */
    NOT_ALLOWED_TO_COLLECT = "NOT_ALLOWED_TO_COLLECT",
    /** A complex surgical procedure (pancreaticoduodenectomy) involving removal of the head of the pancreas, duodenum, gallbladder, and part of the bile duct, typically performed for pancreatic cancer. */
    WHIPPLE_PROCEDURE = "WHIPPLE_PROCEDURE",
    /** Surgical removal of a tumor or organ intact and in its entirety without cutting into the mass. */
    ENUCLEATION = "ENUCLEATION",
    /** Surgical removal of the entire breast along with most or all of the axillary lymph nodes, while preserving the chest wall muscles. */
    MODIFIED_RADICAL_MASTECTOMY = "MODIFIED_RADICAL_MASTECTOMY",
    /** A minimally invasive procedure in which a needle is inserted into the peritoneal cavity to drain ascitic fluid for diagnostic or therapeutic purposes. */
    PARACENTESIS = "PARACENTESIS",
    /** Surgical procedure involving the removal of a portion of the skull to access the brain for tumor resection or biopsy. */
    OPEN_CRANIOTOMY = "OPEN_CRANIOTOMY",
    /** Surgical removal of a wedge-shaped section of an organ, most commonly the lung, to excise a tumor or lesion. */
    WEDGE_RESECTION = "WEDGE_RESECTION",
    /** Minimally invasive surgical removal of an entire kidney and surrounding tissue using a laparoscope, performed to treat renal cell carcinoma. */
    LAPAROSCOPIC_RADICAL_NEPHRECTOMY = "LAPAROSCOPIC_RADICAL_NEPHRECTOMY",
    /** Surgical removal of a tumor-bearing portion of the kidney through an open incision while preserving the remaining healthy kidney tissue. */
    OPEN_PARTIAL_NEPHRECTOMY = "OPEN_PARTIAL_NEPHRECTOMY",
    /** Endoscopic surgical procedure performed through the urethra to remove tumors or tissue from the bladder or prostate without external incision. */
    TRANSURETHRAL_RESECTION = "TRANSURETHRAL_RESECTION",
    /** Surgical removal of the sigmoid colon, the S-shaped final section of the large intestine before the rectum. */
    SIGMOID_COLECTOMY = "SIGMOID_COLECTOMY",
    /** Surgical removal of one or both ovaries, performed to treat ovarian cancer or as a risk-reducing measure in high-risk individuals. */
    OOPHORECTOMY = "OOPHORECTOMY",
    /** Complete surgical removal of the liver, typically performed in preparation for liver transplantation. */
    TOTAL_HEPATECTOMY = "TOTAL_HEPATECTOMY",
    /** The method of specimen collection could not be definitively determined from available information. */
    INDETERMINANT = "INDETERMINANT",
    /** Surgical removal of the majority but not all of a tumor or organ, leaving behind a remnant due to technical or safety constraints. */
    SUBTOTAL_RESECTION = "SUBTOTAL_RESECTION",
    /** Surgical removal of the left portion of the colon, including the descending colon and part of the transverse colon. */
    LEFT_HEMICOLECTOMY = "LEFT_HEMICOLECTOMY",
    /** Minimally invasive collection of tissue or fluid using a hollow needle inserted into a lesion or mass for pathological analysis. */
    NEEDLE_BIOPSY = "NEEDLE_BIOPSY",
    /** A specimen collection method that does not correspond to any of the other specifically defined permissible values. */
    OTHER = "OTHER",
    /** Surgical removal of all or part of the pancreas, performed to treat pancreatic cancer or other pancreatic neoplasms. */
    PANCREATECTOMY = "PANCREATECTOMY",
    /** Minimally invasive biopsy of thoracic structures performed using a thoracoscope inserted through small chest wall incisions. */
    THORACOSCOPIC_BIOPSY = "THORACOSCOPIC_BIOPSY",
    /** Surgical removal of the entire breast tissue including the nipple and areola, without removal of the underlying chest muscles or axillary lymph nodes. */
    TOTAL_MASTECTOMY = "TOTAL_MASTECTOMY",
    /** Surgical removal of an entire suspicious lesion or lymph node for pathological examination, intending complete excision of the abnormal tissue. */
    EXCISIONAL_BIOPSY = "EXCISIONAL_BIOPSY",
    /** Collection of a liquid bone marrow sample via needle aspiration, typically from the iliac crest, for hematologic diagnosis and analysis. */
    BONE_MARROW_ASPIRATE = "BONE_MARROW_ASPIRATE",
    /** Surgical removal of a tumor and a small margin of surrounding tissue, limited to the immediate area of the lesion. */
    LOCAL_RESECTION = "LOCAL_RESECTION",
    /** Surgical removal of a lobe of an organ, most commonly a lobe of the lung, to treat malignancies confined to that lobe. */
    LOBECTOMY = "LOBECTOMY",
    /** Minimally invasive diagnostic procedure using a thin needle and syringe to extract cells or fluid from a suspicious lesion for cytological analysis. */
    FINE_NEEDLE_ASPIRATION = "FINE_NEEDLE_ASPIRATION",
    /** Surgical removal of all or part of the omentum, the fatty tissue covering the abdominal organs, often performed during cytoreductive surgery for ovarian cancer. */
    OMENTECTOMY = "OMENTECTOMY",
    /** Surgical excision of a tumor mass, with the extent of surrounding tissue removal depending on tumor type, location, and surgical intent. */
    TUMOR_RESECTION = "TUMOR_RESECTION",
    /** Surgical removal of the urinary bladder, either in part (partial) or entirety (radical), typically performed to treat bladder cancer. */
    CYSTECTOMY = "CYSTECTOMY",
    /** Surgical removal of all visually and grossly identifiable tumor tissue, as determined by the operating surgeon at the time of surgery. */
    GROSS_TOTAL_RESECTION = "GROSS_TOTAL_RESECTION",
    /** Minimally invasive procedure in which a needle is inserted into the pleural space to aspirate fluid for diagnostic analysis or therapeutic relief. */
    THORACENTESIS = "THORACENTESIS",
    /** Surgical removal of the upper rectum through an abdominal approach with restoration of bowel continuity, used to treat rectal cancer. */
    ANTERIOR_RESECTION_OF_RECTUM = "ANTERIOR_RESECTION_OF_RECTUM",
    /** Surgical procedure involving the transfer of an organ or tissue from a donor to a recipient, with specimen collection occurring at the time of organ procurement or implantation. */
    TRANSPLANT = "TRANSPLANT",
    /** Minimally invasive removal of a tumor-bearing portion of the kidney using laparoscopic techniques, preserving the remaining renal tissue. */
    LAPAROSCOPIC_PARTIAL_NEPHRECTOMY = "LAPAROSCOPIC_PARTIAL_NEPHRECTOMY",
    /** Complete removal of the prostate gland performed using robot-assisted laparoscopic surgery, offering enhanced precision and minimal invasiveness. */
    LAPAROSCOPIC_RADICAL_PROSTATECTOMY_WITH_ROBOTICS = "LAPAROSCOPIC_RADICAL_PROSTATECTOMY_WITH_ROBOTICS",
    /** Surgical removal of an entire lung, typically performed to treat lung cancer confined to one lung that is not amenable to lesser resection. */
    PNEUMONECTOMY = "PNEUMONECTOMY",
    /** Surgical removal of the entire colon and rectum, typically performed for colorectal cancer or inflammatory bowel disease with dysplasia. */
    PAN_PROCTO_COLECTOMY = "PAN_PROCTO_COLECTOMY",
    /** Surgical removal of the uterus by an unspecified or not otherwise specified technique or extent. */
    HYSTERECTOMY_NOS = "HYSTERECTOMY_NOS",
    /** Removal of a cylindrical core of tissue using a large-bore needle to obtain a histologically intact sample for pathological diagnosis. */
    CORE_BIOPSY = "CORE_BIOPSY",
    /** Surgical removal of the entire breast tissue including the nipple-areola complex, without removing axillary lymph nodes or chest wall muscles. */
    SIMPLE_MASTECTOMY = "SIMPLE_MASTECTOMY",
    /** Breast-conserving surgery in which only the tumor and a margin of surrounding normal tissue are removed, leaving the remaining breast intact. */
    LUMPECTOMY = "LUMPECTOMY",
    /** Tissue sampling performed through an endoscope inserted into a body cavity, allowing direct visualization and targeted biopsy of suspicious lesions. */
    ENDOSCOPIC_BIOPSY = "ENDOSCOPIC_BIOPSY",
    /** Surgical removal of the uterus and cervix without removing the parametria, upper vagina, or lymph nodes, used for benign or early-stage disease. */
    SIMPLE_HYSTERECTOMY = "SIMPLE_HYSTERECTOMY",
    /** Surgical removal of one or more lymph nodes for pathological examination or as part of cancer staging and treatment. */
    LYMPHADENECTOMY = "LYMPHADENECTOMY",
    /** Tissue sampling performed using a laparoscope introduced through small abdominal incisions, allowing visualization and biopsy of intraperitoneal structures. */
    LAPAROSCOPIC_BIOPSY = "LAPAROSCOPIC_BIOPSY",
    /** Cytoreductive surgery aimed at removing as much tumor mass as possible when complete resection is not feasible, to reduce tumor burden and improve treatment response. */
    TUMOR_DEBULKING = "TUMOR_DEBULKING",
    /** Therapeutic or diagnostic removal of accumulated fluid from the peritoneal cavity, which may be examined for malignant cells. */
    ASCITES_DRAINAGE = "ASCITES_DRAINAGE",
    /** Endoscopic technique for removing superficial tumors or lesions confined to the mucosal layer of the gastrointestinal tract. */
    ENDOSCOPIC_MUCOSAL_RESECTION = "ENDOSCOPIC_MUCOSAL_RESECTION",
    /** Complete removal of the prostate gland using standard laparoscopic techniques without robotic assistance. */
    LAPAROSCOPIC_RADICAL_PROSTATECTOMY_WITHOUT_ROBOTICS = "LAPAROSCOPIC_RADICAL_PROSTATECTOMY_WITHOUT_ROBOTICS",
    /** Surgical removal of the entire large intestine (colon) while preserving the rectum, typically performed for colorectal cancer or hereditary polyposis syndromes. */
    TOTAL_COLECTOMY = "TOTAL_COLECTOMY",
    /** Non-invasive sampling of circulating tumor cells, cell-free DNA, or other cancer biomarkers from a body fluid, most commonly blood. */
    LIQUID_BIOPSY = "LIQUID_BIOPSY",
    /** Extensive surgical removal of the uterus, cervix, upper vagina, parametria, and regional lymph nodes, performed for gynecologic malignancies such as cervical cancer. */
    RADICAL_HYSTERECTOMY = "RADICAL_HYSTERECTOMY",
    /** Surgical removal of a tumor or diseased tissue, used as a general term when the specific resection type is not further specified. */
    SURGICAL_RESECTION = "SURGICAL_RESECTION",
    /** Complete removal of a kidney, adrenal gland, and surrounding fatty tissue through a traditional open incision, performed to treat renal cell carcinoma. */
    OPEN_RADICAL_NEPHRECTOMY = "OPEN_RADICAL_NEPHRECTOMY",
    /** Surgical removal of the transverse colon, the middle horizontal portion of the large intestine connecting the ascending and descending colon. */
    TRANSVERSE_COLECTOMY = "TRANSVERSE_COLECTOMY",
    /** Laparoscopic radical nephrectomy performed with the aid of a hand port that allows direct manual assistance during the minimally invasive procedure. */
    HAND_ASSISTED_LAPAROSCOPIC_RADICAL_NEPHRECTOMY = "HAND_ASSISTED_LAPAROSCOPIC_RADICAL_NEPHRECTOMY",
    /** Removal of a small cylindrical core of skin or mucosal tissue using a circular cutting instrument for dermatological or mucosal pathological diagnosis. */
    PUNCH_BIOPSY = "PUNCH_BIOPSY",
    /** Surgical removal of a portion of the liver, performed to resect primary liver tumors or metastatic deposits while preserving adequate hepatic function. */
    PARTIAL_HEPATECTOMY = "PARTIAL_HEPATECTOMY",
    /** Surgical removal of the uterine body while leaving the cervix in place, also known as a subtotal hysterectomy. */
    SUPRACERVICAL_HYSTERECTOMY = "SUPRACERVICAL_HYSTERECTOMY",
    /** A surgical resection procedure that does not correspond to any of the other specifically defined resection types. */
    OTHER_SURGICAL_RESECTION = "OTHER_SURGICAL_RESECTION",
    /** The method of specimen collection was not documented or reported in the available records. */
    NOT_REPORTED = "NOT_REPORTED",
    /** Complete surgical removal of the uterus and cervix, sometimes also including the ovaries and fallopian tubes, to treat uterine or cervical malignancies. */
    FULL_HYSTERECTOMY = "FULL_HYSTERECTOMY",
    /** Surgical removal of the palatine tonsils, performed for tonsillar tumors or as part of treatment for oropharyngeal cancer. */
    TONSILLECTOMY = "TONSILLECTOMY",
    /** Partial removal of the larynx above the vocal cords (glottis), used to treat supraglottic laryngeal cancer while preserving voice function. */
    SUPRAGLOTTIC_LARYNGECTOMY = "SUPRAGLOTTIC_LARYNGECTOMY",
    /** Surgical removal of the superficial lobe of the parotid gland, typically performed to excise parotid tumors located superficial to the facial nerve. */
    SUPERFICIAL_PAROTIDECTOMY = "SUPERFICIAL_PAROTIDECTOMY",
    /** Surgical removal of the larynx and part or all of the pharynx, performed for advanced cancers involving both structures. */
    LARYNGOPHARYNGECTOMY = "LARYNGOPHARYNGECTOMY",
    /** Surgical removal of all or part of the maxilla (upper jaw), performed to treat malignant tumors of the hard palate, maxillary sinus, or upper jaw. */
    MAXILLECTOMY = "MAXILLECTOMY",
    /** Nephron-sparing surgery in which only the tumor-bearing portion of the kidney is removed, preserving the remaining healthy renal parenchyma. */
    PARTIAL_NEPHRECTOMY = "PARTIAL_NEPHRECTOMY",
    /** Surgical removal of all or part of the mandible (lower jaw), performed to treat malignant tumors involving the mandible or adjacent oral cavity. */
    MANDIBULECTOMY = "MANDIBULECTOMY",
    /** Surgical excision of tumor-bearing tissue from the buccal mucosa (inner lining of the cheek), performed to treat oral cavity cancers. */
    BUCCAL_MUCOSAL_RESECTION = "BUCCAL_MUCOSAL_RESECTION",
    /** Partial laryngectomy involving vertical removal of one side of the larynx, used to treat glottic cancers while preserving voice and swallowing function. */
    VERTICAL_HEMILARYNGECTOMY = "VERTICAL_HEMILARYNGECTOMY",
    /** Complete surgical removal of an entire kidney, performed to treat renal malignancies or other kidney diseases. */
    TOTAL_NEPHRECTOMY = "TOTAL_NEPHRECTOMY",
    /** Complete surgical removal of the larynx, resulting in permanent loss of natural voice, performed for advanced laryngeal cancer. */
    TOTAL_LARYNGECTOMY = "TOTAL_LARYNGECTOMY",
    /** Minimally invasive surgical technique using a laser delivered through the mouth to precisely excise laryngeal or pharyngeal tumors without external incision. */
    TRANSORAL_LASER_EXCISION = "TRANSORAL_LASER_EXCISION",
    /** Surgical removal of the parotid gland by an unspecified or not otherwise specified extent or technique. */
    PAROTIDECTOMY_NOS = "PAROTIDECTOMY_NOS",
    /** Extensive surgical removal of the entire maxilla along with surrounding structures, performed for aggressive or extensive malignant tumors of the upper jaw. */
    RADICAL_MAXILLECTOMY = "RADICAL_MAXILLECTOMY",
    /** Surgical removal of a laryngeal lesion performed entirely through the mouth using endoscopic instruments, without external neck incision. */
    ENDOLARYNGEAL_EXCISION = "ENDOLARYNGEAL_EXCISION",
    /** Surgical removal of all or part of the palate, performed to treat malignant tumors involving the hard or soft palate. */
    PALATECTOMY = "PALATECTOMY",
    /** Surgical removal of all or part of the tongue, performed to treat oral tongue or base of tongue malignancies. */
    GLOSSECTOMY = "GLOSSECTOMY",
    /** Surgical removal of a portion of the larynx while preserving remaining laryngeal function, used for early to intermediate-stage laryngeal cancers. */
    PARTIAL_LARYNGECTOMY = "PARTIAL_LARYNGECTOMY",
    /** Systematic surgical removal of a group of regional lymph nodes for pathological staging or therapeutic management of cancer spread. */
    LYMPH_NODE_DISSECTION = "LYMPH_NODE_DISSECTION",
    /** Complete surgical removal of the prostate gland, seminal vesicles, and surrounding tissue, performed to treat localized prostate cancer. */
    RADICAL_PROSTATECTOMY = "RADICAL_PROSTATECTOMY",
    /** Surgical removal of the deep lobe of the parotid gland, performed for tumors located deep to the facial nerve. */
    DEEP_PAROTIDECTOMY = "DEEP_PAROTIDECTOMY",
    /** Partial surgical removal of the prostate gland, in which only a portion of the gland is excised rather than the complete organ. */
    SUBTOTAL_PROSTATECTOMY = "SUBTOTAL_PROSTATECTOMY",
    /** Complete surgical removal of the kidney along with the adrenal gland, surrounding fatty tissue, and regional lymph nodes, performed for renal cell carcinoma. */
    RADICAL_NEPHRECTOMY = "RADICAL_NEPHRECTOMY",
    /** Partial laryngectomy involving removal of the supracricoid structures while preserving the cricoid cartilage, used for select intermediate-stage laryngeal cancers. */
    SUPRACRICOID_LARYNGECTOMY = "SUPRACRICOID_LARYNGECTOMY",
    /** Surgical removal of a portion of the maxilla, performed for localized malignant or benign tumors that do not require total maxillary resection. */
    PARTIAL_MAXILLECTOMY = "PARTIAL_MAXILLECTOMY",
};
/**
* Types of measurements that reflect the quality of a specimen or its suitability for use.
*/
export enum SpecimenQualityObservationTypeEnum {
    
    /** Ratio of absorbance measured at a wavelength of 260 over that at a wavelength of 280. */
    A260_A280_RATIO = "A260_A280_RATIO",
    /** Ratio of quantity of 28s RNA over that of 16s RNA. */
    RIBOSOMAL_RNA_28S_16S_RATIO = "RIBOSOMAL_RNA_28S_16S_RATIO",
};
/**
* A type of method used in determining the quantity of a specimen.
*/
export enum SpecimenQualityObservationMethodEnum {
    
    /** A technique used to measure light absorbance across the ultraviolet and visible ranges of the electromagnetic spectrum. */
    UV_SPEC = "UV_SPEC",
    /** A technique applying the Pico488 fluorescent sensor dye that is used for quantifying the amount of double-stranded DNA (dsDNA) present in a given sample. */
    PICO_GREEN = "PICO_GREEN",
};
/**
* Measures related to the quantity of a specimen or analyte it currently contains - e.g. its weight, volume, or concentration.
*/
export enum SpecimenQuantityObservationTypeEnum {
    
    /** The current weight of the specimen, at the time of recording (as opposed to an initial weight before its processing or portioning). */
    WEIGHT = "WEIGHT",
    /** The current total volume of the specimen, at the time of recording. */
    VOLUME = "VOLUME",
    /** The concentration of an extracted analyte that is present in a specimen (specifically, in a specimen of type 'analyte', or an 'aliquot' derived from an analyte). For example, the concentration of DNA in a specimen created through extracting DNA from a blood sample. */
    CONCENTRATION = "CONCENTRATION",
};
/**
* The high-level type of processing activity performed.
*/
export enum SpecimenProcessingActivityTypeEnum {
    
    /** A processing activity that applies chemicals to preserve biological tissues from decay due to autolysis or putrefaction */
    FIXATION = "FIXATION",
    /** A processing activity that aims to freeze a specimen. */
    FREEZING = "FREEZING",
    /** A processing activity that aims to secure a specimen or slide in place in preparation for further examination (usually via microscopy) */
    MOUNTING = "MOUNTING",
    /** A processing activity that aims to preserve a specimen. */
    PRESERVATION = "PRESERVATION",
};
/**
* Standard units of measurement from the [Units of Measurement (UOM) ontology](https://units-of-measurement.org/). Units-of-measurement (UOM) provides URLs for Unified Code for Units of Measure (UCUM) codes, and mappings to a number of units ontologies and systems, in human- and machine-readable linked data formats.
*/
export enum UnitOfMeasurementEnum {
    
};
/**
* Social Determinants of Health domains as defined in the Gravity Project
*/
export enum GravityDomainEnum {
    
    /** The ability to access and use digital technologies, including internet connectivity and devices. */
    DIGITAL_ACCESS = "DIGITAL_ACCESS",
    /** The capacity to find, evaluate, and communicate information using digital technology. */
    DIGITAL_LITERACY = "DIGITAL_LITERACY",
    /** The highest level of formal education an individual has completed. */
    EDUCATIONAL_ATTAINMENT = "EDUCATIONAL_ATTAINMENT",
    /** Physical, emotional, financial, or other mistreatment or neglect of older adults. */
    ELDER_ABUSE = "ELDER_ABUSE",
    /** An individual's current relationship to the workforce, including employment, unemployment, or underemployment. */
    EMPLOYMENT_STATUS = "EMPLOYMENT_STATUS",
    /** Inadequate financial resources to meet basic needs and maintain economic stability. */
    FINANCIAL_INSECURITY = "FINANCIAL_INSECURITY",
    /** Limited or uncertain access to adequate, nutritious food due to financial or other constraints. */
    FOOD_INSECURITY = "FOOD_INSECURITY",
    /** Whether an individual has health insurance and the type or adequacy of that coverage. */
    HEALTH_INSURANCE_COVERAGE_STATUS = "HEALTH_INSURANCE_COVERAGE_STATUS",
    /** The degree to which individuals can obtain, process, and understand basic health information to make appropriate health decisions. */
    HEALTH_LITERACY = "HEALTH_LITERACY",
    /** The condition of lacking a fixed, regular, and adequate nighttime residence. */
    HOMELESSNESS = "HOMELESSNESS",
    /** Difficulty maintaining stable housing, including risk of eviction, frequent moves, or inability to pay rent or mortgage. */
    HOUSING_INSTABILITY = "HOUSING_INSTABILITY",
    /** Living conditions that are unsafe, overcrowded, or otherwise fail to meet basic habitability standards. */
    INADEQUATE_HOUSING = "INADEQUATE_HOUSING",
    /** Physical, sexual, psychological, or economic abuse perpetrated by a current or former intimate partner. */
    INTIMATE_PARTNER_VIOLENCE_IPV = "INTIMATE_PARTNER_VIOLENCE_IPV",
    /** Inability to meet basic material needs such as food, housing, clothing, or medical care. */
    MATERIAL_HARDSHIP = "MATERIAL_HARDSHIP",
    /** The financial strain caused by out-of-pocket medical expenses relative to an individual's or household's income. */
    MEDICAL_COST_BURDEN = "MEDICAL_COST_BURDEN",
    /** The degree to which an individual has relationships and social support networks that promote well-being. */
    SOCIAL_CONNECTION = "SOCIAL_CONNECTION",
    /** Psychological or physical tension arising from adverse or demanding circumstances that affects health and well-being. */
    STRESS = "STRESS",
    /** Lack of reliable, safe, or affordable transportation needed to meet daily needs and access services. */
    TRANSPORTATION_INSECURITY = "TRANSPORTATION_INSECURITY",
    /** Inability to reliably afford or access essential utilities such as electricity, heat, or water. */
    UTILITY_INSECURITY = "UTILITY_INSECURITY",
    /** Whether an individual has served in the military, which may affect eligibility for benefits and expose them to unique health risks. */
    VETERAN_STATUS = "VETERAN_STATUS",
};
/**
* The clinical severity level assigned to a condition or diagnosis.
*/
export enum ConditionSeverityEnum {
    
    /** A condition that causes minimal symptoms or functional impairment and typically does not require intensive intervention. */
    MILD = "OMOP:4116992",
    /** A condition that causes noticeable symptoms or functional impairment and may require active treatment or monitoring. */
    MODERATE = "OMOP:4285732",
    /** A condition that causes significant symptoms or functional impairment, often requiring urgent or intensive intervention. */
    SEVERE = "OMOP:4087703",
};
/**
* Values describing the relationship between an individual and family members.
*/
export enum FamilyRelationshipEnum {
    
    /** A relation to one's self. */
    ONESELF = "OMOP:45884467",
    /** A relation to a natural parent (mother or father) when otherwise not specified. */
    NATURAL_PARENT = "OMOP:4029630",
    /** A relation to a natural father. */
    NATURAL_FATHER = "OMOP:4321888",
    /** A relation to a natural mother. */
    NATURAL_MOTHER = "OMOP:4277283",
    /** A relation to a natural sibling (sister or brother) when otherwise not specified. */
    NATURAL_SIBLING = "OMOP:4218412",
    /** A relation to a natural brother. */
    NATURAL_BROTHER = "OMOP:4263682",
    /** A relation to a natural sister. */
    NATURAL_SISTER = "OMOP:4251326",
    /** A relation to a natural child. */
    NATURAL_CHILD = "OMOP:4326600",
    /** A generic blood relation. */
    BLOOD_RELATIVE = "OMOP:4053608",
};
/**
* Values describing the types of MeasurementObservations.
*/
export enum MeasurementObservationTypeEnum {
    
    /** Albumin in blood | The amount of albumin when measured in blood serum. */
    OBACOLON2050068 = "OBA:2050068",
    /** Alpha-1 antitrypsin in serum | The amount of alpha-1-antitrypsin when measured in blood serum. */
    OBACOLON2050075 = "OBA:2050075",
    /** ALT SGPT | The amount of alanine aminotransferase when measured in blood serum. */
    OBACOLON2050062 = "OBA:2050062",
    /** basophils count | The amount of a basophil. */
    OBACOLONVT0002607 = "OBA:VT0002607",
    /** Bilirubin Unconjugated Indirect | The amount of bilirubin IXalpha when measured in blood. */
    OBACOLONVT0001569 = "OBA:VT0001569",
    /** BMI | A compound attribute that is the ratio of body mass to body height. */
    OBACOLON2045455 = "OBA:2045455",
    /** BNP | The amount of natriuretic peptides B when measured in anatomical entity. */
    OBACOLON2045303 = "OBA:2045303",
    /** Body weight | The mass of a multicellular organism. */
    OBACOLONVT0001259 = "OBA:VT0001259",
    /** BUN | The amount of urea when measured in blood. */
    OBACOLONVT0005265 = "OBA:VT0005265",
    /** CD40 in blood | The amount of CD40 ligand (human) when measured in blood. */
    OBACOLON2052305 = "OBA:2052305",
    /** Chloride in blood | The amount of chloride when measured in blood. */
    OBACOLONVT0003018 = "OBA:VT0003018",
    /** Creatinine in blood | The amount of creatinine when measured in blood serum. */
    OBACOLON2050096 = "OBA:2050096",
    /** Creatinine in urine | The amount of creatinine when measured in urine. */
    OBACOLONVT0010540 = "OBA:VT0010540",
    /** Cystatin C in blood | The amount of cystatin-C (human) when measured in blood. */
    OBACOLON2052375 = "OBA:2052375",
    /** E-selectin in blood | The amount of E-selectin (human) when measured in blood. */
    OBACOLON2052778 = "OBA:2052778",
    /** Eosinophils count | The amount of a eosinophil. */
    OBACOLONVT0002602 = "OBA:VT0002602",
    /** Erythrocyte Sed Rate | The buoyancy of an erythrocyte. */
    OBACOLON2045235 = "OBA:2045235",
    /** Factor VII | The amount of coagulation factor VII when measured in blood serum. */
    OBACOLON2041535 = "OBA:2041535",
    /** Ferritin | The amount of ferritin complex when measured in blood. */
    OBACOLONVT0010513 = "OBA:VT0010513",
    /** Fibrinogen | The amount of fibrinogen complex. */
    OBACOLON0000061 = "OBA:0000061",
    /** GFR | The rate of glomerular filtration. */
    OBACOLON0003747 = "OBA:0003747",
    /** Glucose in blood | The amount of glucose when measured in blood. */
    OBACOLONVT0000188 = "OBA:VT0000188",
    /** HDL | The amount of high-density lipoprotein cholesterol when measured in blood. */
    OBACOLONVT0000184 = "OBA:VT0000184",
    /** Heart rate | The rate of a heart contraction. */
    OBACOLON1001087 = "OBA:1001087",
    /** Height | The height of a multicellular organism. */
    OBACOLONVT0001253 = "OBA:VT0001253",
    /** Hematocrit | The volume of an erythrocyte when measured in blood. */
    OBACOLON2045381 = "OBA:2045381",
    /** Hemoglobin | The amount of hemoglobin when measured in blood. */
    OBACOLON2060175 = "OBA:2060175",
    /** Hip circumference | The circumference of a hip. */
    OBACOLON1000032 = "OBA:1000032",
    /** Insulin in blood | The amount of insulin when measured in blood. */
    OBACOLON2060174 = "OBA:2060174",
    /** IL6 | interleukin 6 in blood | The amount of interleukin-6 (human) when measured in blood. */
    OBACOLON2052890 = "OBA:2052890",
    /** Lactate Dehydrogenase LDH | The amount of lactate dehydrogenase complex when measured in blood. */
    OBACOLONVT0010477 = "OBA:VT0010477",
    /** Lactate in blood | The amount of lactate when measured in blood. */
    OBACOLONVT0010616 = "OBA:VT0010616",
    /** LDL | The amount of low-density lipoprotein cholesterol when measured in blood. */
    OBACOLONVT0000181 = "OBA:VT0000181",
    /** Lymphocytes count | The number of lymphocytes. */
    OBACOLONVT0000717 = "OBA:VT0000717",
    /** MCP1 in blood | The amount of C-C motif chemokine 2 (CCL2)(human) when measured in blood. */
    OBACOLON2052436 = "OBA:2052436",
    /** Mean arterial pressure | The pressure of arterial blood. */
    OBACOLONVT2000000 = "OBA:VT2000000",
    /** mean corpuscular hemoglobin | The amount of hemoglobin when measured in an erythrocyte. */
    OBACOLON2045301 = "OBA:2045301",
    /** mean corpuscular volume | The volume of an erythrocyte. */
    OBACOLON0003460 = "OBA:0003460",
    /** mean platelet volume | The volume of a platelet. */
    OBACOLON0003277 = "OBA:0003277",
    /** MMP9 in blood | The amount of a matrix metalloproteinase-9 (human) when measured in blood. */
    OBACOLON2052397 = "OBA:2052397",
    /** Myeloperoxidase in blood | The amount of a myeloperoxidase (human) when measured in blood. */
    OBACOLON2052389 = "OBA:2052389",
    /** Neutrophils count | The amount of a neutrophil. */
    OBACOLONVT0000222 = "OBA:VT0000222",
    /** P-selectin in blood | The amount of a P-selectin (human) when measured in blood. */
    OBACOLON2052701 = "OBA:2052701",
    /** pH of blood | The acidity of blood. */
    OBACOLON2045409 = "OBA:2045409",
    /** Potassium in blood | The amount of potassium when measured in blood. */
    OBACOLONVT0002668 = "OBA:VT0002668",
    /** QRS interval | See also EFO_0005054 */
    OBACOLON1001086 = "OBA:1001086",
    /** Red blood cell count | The amount of erythrocytes. | RBC */
    OBACOLONVT0001586 = "OBA:VT0001586",
    /** Sleep hours | The duration of sleep. */
    OBACOLON2040171 = "OBA:2040171",
    /** Sodium in blood | The amount of sodium when measured in blood. */
    OBACOLONVT0001776 = "OBA:VT0001776",
    /** SpO2 | The concentration of oxygen when measured in blood. */
    OBACOLON2045443 = "OBA:2045443",
    /** Temperature | The temperature of a multicellular organism. */
    OBACOLONVT0005535 = "OBA:VT0005535",
    /** TNFa in blood | The amount of tumor necrosis factor (human) when measured in blood. */
    OBACOLON2051979 = "OBA:2051979",
    /** TNFa-R1 in blood | The amount of tumor necrosis factor receptor superfamily member 1A (human) when measured in blood. */
    OBACOLON2051975 = "OBA:2051975",
    /** Total cholesterol in blood | The amount of cholesterol when measured in blood. */
    OBACOLONVT0000180 = "OBA:VT0000180",
    /** Triglycerides in blood | The amount of triglycerides when measured in blood. */
    OBACOLONVT0002644 = "OBA:VT0002644",
    /** von Willebrand factor | The amount of von Willebrand factor (human) when measured in blood. */
    OBACOLON2052741 = "OBA:2052741",
    /** Waist circumference | The circumference of an abdominal segment of trunk. */
    OBACOLON1001085 = "OBA:1001085",
    /** White blood cell count | The amount of leukocytes. */
    OBACOLONVT0000217 = "OBA:VT0000217",
    /** Albumin in urine | The amount of albumin when measured in urine. */
    OBACOLONVT0002871 = "OBA:VT0002871",
    /** Factor VIII | The amount of coagulation factor VIII when measured in blood serum. */
    OBACOLON2041536 = "OBA:2041536",
    /** monocytes count | The amount of monocytes. */
    OBACOLONVT0000223 = "OBA:VT0000223",
    /** SNOMED | Cigarette smoking tobacco */
    OMOPCOLON4282779 = "OMOP:4282779",
    /** LOINC isoprostane_8_epi_pgf2a | Prostaglandin F2 alpha [Mass/volume] in Urine | 8-epi-PGF2 */
    OMOPCOLON3011888 = "OMOP:3011888",
    /** LOINC lppla2_act | Lipoprotein associated phospholipase A2 [Enzymatic activity/volume] in Serum or Plasma | LP-PLA2 */
    OMOPCOLON36305170 = "OMOP:36305170",
    /** SNOMED apnea_hypop_index | Apnea Hypopnea Index | AHI */
    OMOPCOLON37396400 = "OMOP:37396400",
    /** SNOMED albumin_creatinine | Urine albumin/creatinine ratio measurement | uACR */
    OMOPCOLON4154347 = "OMOP:4154347",
    /** SNOMED alcohol_servings | Alcohol units consumed per week */
    OMOPCOLON35609491 = "OMOP:35609491",
    /** SNOMED ast_sgot | Aspartate aminotransferase measurement | AST SGOT */
    OMOPCOLON4263457 = "OMOP:4263457",
    /** SNOMED bilirubin_con | Conjugated bilirubin measurement */
    OMOPCOLON44805650 = "OMOP:44805650",
    /** SNOMED bilirubin_tot | Bilirubin, total measurement */
    OMOPCOLON4230543 = "OMOP:4230543",
    /** SNOMED bun_creatinine | BUN/Creatinine ratio */
    OMOPCOLON4112223 = "OMOP:4112223",
    /** SNOMED crp | C-reactive protein measurement */
    OMOPCOLON4208414 = "OMOP:4208414",
    /** SNOMED cac_score | Coronary artery calcium score */
    OMOPCOLON42872742 = "OMOP:42872742",
    /** SNOMED carotid_imt | Carotid intima media thickness */
    OMOPCOLON4138462 = "OMOP:4138462",
    /** LOINC | Tobacco smoking status */
    OMOPCOLON43054909 = "OMOP:43054909",
    /** SNOMED d_dimer | D-dimer level */
    OMOPCOLON37393605 = "OMOP:37393605",
    /** SNOMED bp_diastolic | Diastolic blood pressure */
    OMOPCOLON4154790 = "OMOP:4154790",
    /** SNOMED egfr | Estimated glomerular filtration rate by laboratory calculation */
    OMOPCOLON37208635 = "OMOP:37208635",
    /** SNOMED fast_gluc_bld | Fasting blood glucose measurement */
    OMOPCOLON4156660 = "OMOP:4156660",
    /** SNOMED fev1 | Forced expired volume in 1 second */
    OMOPCOLON4241837 = "OMOP:4241837",
    /** LOINC fev1_fvc | FEV1/FVC */
    OMOPCOLON3011505 = "OMOP:3011505",
    /** LOINC FEV1/FVC --post bronchodilation */
    OMOPCOLON42868459 = "OMOP:42868459",
    /** LOINC fruit_serving | Fruit servings 24 hour Estimated */
    OMOPCOLON21493059 = "OMOP:21493059",
    /** SNOMED fvc | Forced vital capacity */
    OMOPCOLON4176265 = "OMOP:4176265",
    /** SNOMED hemo_a1c | Hemoglobin A1c measurement */
    OMOPCOLON4184637 = "OMOP:4184637",
    /** ICAM-1 | amount of intercellular adhesion molecule 1 in blood |  */
    OBACOLON2100050 = "OBA:2100050",
    /** LOINC il1_beta | Interleukin 1 beta [Mass/volume] in Serum or Plasma */
    OMOPCOLON3001804 = "OMOP:3001804",
    /** LOINC il10 | Interleukin 10 [Mass/volume] in Serum or Plasma */
    OMOPCOLON3004578 = "OMOP:3004578",
    /** LOINC il18 | Interleukin 18 [Mass/volume] in Serum or Plasma */
    OMOPCOLON3043144 = "OMOP:3043144",
    /** SNOMED lympho_pct | Lymphocyte percent count in blood */
    OMOPCOLON37208690 = "OMOP:37208690",
    /** LOINC lppla2_mass | Lipoprotein associated phospholipase A2 [Mass/volume] in Serum or Plasma | LP-PLA2 */
    OMOPCOLON3041450 = "OMOP:3041450",
    /** SNOMED mchc | MCHC - Mean corpuscular haemoglobin concentration */
    OMOPCOLON37393850 = "OMOP:37393850",
    /** SNOMED neutro_pct | Neutrophil percent count in blood */
    OMOPCOLON37208698 = "OMOP:37208698",
    /** CPT4 opg | Oncology (pancreatic cancer), multiplex immunoassay of C5, C4, cystatin C, factor B, osteoprotegerin (OPG), gelsolin, IGFBP3, CA125 and multiplex electrochemiluminescent immunoassay (ECLIA) for CA19-9, serum, diagnostic algorithm reported qualitatively... */
    OMOPCOLON1552124 = "OMOP:1552124",
    /** SNOMED platelet_ct | Platelet count */
    OMOPCOLON4267147 = "OMOP:4267147",
    /** SNOMED pr_ekg | PR interval - finding */
    OMOPCOLON4274406 = "OMOP:4274406",
    /** SNOMED procal | Procalcitonin measurement */
    OMOPCOLON44791466 = "OMOP:44791466",
    /** SNOMED qt_ekg | QT interval - finding */
    OMOPCOLON4273023 = "OMOP:4273023",
    /** SNOMED rdw | Red blood cell distribution width */
    OMOPCOLON37397924 = "OMOP:37397924",
    /** SNOMED resp_rt | Respiratory rate */
    OMOPCOLON4313591 = "OMOP:4313591",
    /** SNOMED sodium_intak | Sodium intake */
    OMOPCOLON606729 = "OMOP:606729",
    /** CDISC | TNF Receptor 1B | tnfr2 */
    OMOPCOLON37543055 = "OMOP:37543055",
    /** SNOMED troponin | Troponin measurement */
    OMOPCOLON4021291 = "OMOP:4021291",
    /** SNOMED vege_serving | Vegetable */
    OMOPCOLON4042886 = "OMOP:4042886",
    /** SNOMED waist_hip | Waist/hip ratio */
    OMOPCOLON4087501 = "OMOP:4087501",
    /** LOINC cesd_score | Center for Epidemiologic Studies Depression Scale-Revised total score [CESD-R] */
    OMOPCOLON36303297 = "OMOP:36303297",
    /** SNOMED fast_lipids | Fasting blood lipids */
    OMOPCOLON4150326 = "OMOP:4150326",
    /** SNOMED pacemaker status | Implantation of cardiac pacemaker */
    OMOPCOLON4144921 = "OMOP:4144921",
    /** SNOMED bp_systolic | Systolic blood pressure */
    OMOPCOLON4152194 = "OMOP:4152194",
    /** LOINC FVC predicted | Forced vital capacity [Volume] Respiratory system Predicted */
    OMOPCOLON3002094 = "OMOP:3002094",
    /** LOINC FEV1 predicted | FEV1 Predicted */
    OMOPCOLON3022891 = "OMOP:3022891",
    /** LOINC FEV1/FVC predicted | FEV1/FVC Predicted */
    OMOPCOLON3024594 = "OMOP:3024594",
    /** LOINC FEV1 percent predicted | FEV1 measured/predicted */
    OMOPCOLON3011708 = "OMOP:3011708",
    /** LOINC FVC percent predicted | FVC measured/predicted */
    OMOPCOLON3005600 = "OMOP:3005600",
    /** SNOMED FEV1/FVC percent predicted | FEV1/FVC measured/predicted */
    OMOPCOLON4196583 = "OMOP:4196583",
    /** CPT4 Albumin; serum, plasma or whole blood */
    OMOPCOLON2212186 = "OMOP:2212186",
    /** CPT4 Albumin; urine (eg, microalbumin), quantitative */
    OMOPCOLON2212188 = "OMOP:2212188",
    /** SNOMED Alanine aminotransferase measurement */
    OMOPCOLON4146380 = "OMOP:4146380",
    /** LOINC Aspartate aminotransferase [Presence] in Serum or Plasma */
    OMOPCOLON3010587 = "OMOP:3010587",
    /** LOINC Basophils [#/volume] in Blood */
    OMOPCOLON3006315 = "OMOP:3006315",
    /** LOINC Body mass index (BMI) [Ratio] */
    OMOPCOLON3038553 = "OMOP:3038553",
    /** SNOMED Brain natriuretic peptide measurement | BNP */
    OMOPCOLON4307029 = "OMOP:4307029",
    /** LOINC Natriuretic peptide B [Mass/volume] in Blood | BNP */
    OMOPCOLON3031569 = "OMOP:3031569",
    /** SNOMED Body weight */
    OMOPCOLON4099154 = "OMOP:4099154",
    /** SNOMED Blood urea nitrogen measurement | BUN */
    OMOPCOLON4017361 = "OMOP:4017361",
    /** SNOMED Calcium volume */
    OMOPCOLON4166120 = "OMOP:4166120",
    /** SNOMED Left carotid artery stenosis */
    OMOPCOLON43020498 = "OMOP:43020498",
    /** SNOMED Right carotid artery stenosis */
    OMOPCOLON43021859 = "OMOP:43021859",
    /** SNOMED Lymphocyte antigen CD40 */
    OMOPCOLON4209737 = "OMOP:4209737",
    /** SNOMED Chloride measurement */
    OMOPCOLON4188066 = "OMOP:4188066",
    /** LOINC Chloride [Moles/volume] in Specimen */
    OMOPCOLON3009024 = "OMOP:3009024",
    /** CPT4 Creatinine; blood */
    OMOPCOLON2212294 = "OMOP:2212294",
    /** LOINC Creatinine [Mass/volume] in Blood */
    OMOPCOLON3051825 = "OMOP:3051825",
    /** LOINC Creatinine [Mass/volume] in Serum or Plasma */
    OMOPCOLON3016723 = "OMOP:3016723",
    /** LOINC Creatinine [Interpretation] in Urine */
    OMOPCOLON3007081 = "OMOP:3007081",
    /** SNOMED Blood cystatin C measurement */
    OMOPCOLON4136584 = "OMOP:4136584",
    /** SNOMED D-dimer mass concentration in plasma */
    OMOPCOLON37172928 = "OMOP:37172928",
    /** LOINC E selectin [Mass/volume] in Blood */
    OMOPCOLON3010372 = "OMOP:3010372",
    /** LOINC Eosinophils [#/volume] in Blood */
    OMOPCOLON3013115 = "OMOP:3013115",
    /** SNOMED Clotting factor VII assay  */
    OMOPCOLON4217630 = "OMOP:4217630",
    /** SNOMED Factor VIII assay */
    OMOPCOLON4148587 = "OMOP:4148587",
    /** SNOMED Household income */
    OMOPCOLON4076114 = "OMOP:4076114",
    /** SNOMED Ferritin measurement */
    OMOPCOLON4176561 = "OMOP:4176561",
    /** LOINC Ferritin [Mass/volume] in Blood */
    OMOPCOLON3011961 = "OMOP:3011961",
    /** LOINC Ferritin [Mass/volume] in Serum or Plasma */
    OMOPCOLON3001122 = "OMOP:3001122",
    /** SNOMED Fibrinogen measurement */
    OMOPCOLON4094436 = "OMOP:4094436",
    /** SNOMED Glomerular filtration rate */
    OMOPCOLON4213477 = "OMOP:4213477",
    /** SNOMED Glucose measurement */
    OMOPCOLON4149519 = "OMOP:4149519",
    /** SNOMED High density lipoprotein measurement | HDL */
    OMOPCOLON4076704 = "OMOP:4076704",
    /** LOINC Heart rate */
    OMOPCOLON3027018 = "OMOP:3027018",
    /** SNOMED Body height */
    OMOPCOLON607590 = "OMOP:607590",
    /** SNOMED Hematocrit determination */
    OMOPCOLON4151358 = "OMOP:4151358",
    /** SNOMED Hemoglobin finding */
    OMOPCOLON4094758 = "OMOP:4094758",
    /** SNOMED Hip circumference */
    OMOPCOLON4111665 = "OMOP:4111665",
    /** SNOMED Insulin measurement */
    OMOPCOLON4060873 = "OMOP:4060873",
    /** LOINC Insulin [Mass/volume] in Serum or Plasma */
    OMOPCOLON3022466 = "OMOP:3022466",
    /** LOINC Insulin [Mass/volume] in Serum or Plasma --12 hours fasting */
    OMOPCOLON3011670 = "OMOP:3011670",
    /** SNOMED IL-6 assay | IL-6 assay | Interleukin 6 */
    OMOPCOLON4332015 = "OMOP:4332015",
    /** SNOMED Lactate dehydrogenase measurement */
    OMOPCOLON4012918 = "OMOP:4012918",
    /** SNOMED Lactate in blood */
    OMOPCOLON1246795 = "OMOP:1246795",
    /** SNOMED Low density lipoprotein measurement | LDL */
    OMOPCOLON4331302 = "OMOP:4331302",
    /** SNOMED Lymphocyte count in blood */
    OMOPCOLON37208689 = "OMOP:37208689",
    /** SNOMED Lymphocyte count */
    OMOPCOLON4254663 = "OMOP:4254663",
    /** LOINC Chemokine (C-C motif) ligand 2 [Mass/volume] in Serum or Plasma | CCL2 */
    OMOPCOLON1617307 = "OMOP:1617307",
    /** SNOMED Mean arterial pressure */
    OMOPCOLON37168599 = "OMOP:37168599",
    /** mean arterial blood pressure | The average blood pressure within an artery over a specified period of time. */
    CMOCOLON0000009 = "CMO:0000009",
    /** SNOMED MCH - Mean corpuscular haemoglobin */
    OMOPCOLON37398674 = "OMOP:37398674",
    /** SNOMED MCV - Mean corpuscular volume */
    OMOPCOLON37393851 = "OMOP:37393851",
    /** SNOMED Mean platelet volume */
    OMOPCOLON37397923 = "OMOP:37397923",
    /** LOINC Matrix metallopeptidase 9 [Mass/volume] in Blood | MMP9 */
    OMOPCOLON40761106 = "OMOP:40761106",
    /** LOINC Monocytes [#/volume] in Blood */
    OMOPCOLON3001604 = "OMOP:3001604",
    /** LOINC Myeloperoxidase [Mass/volume] in Serum by Immunoassay */
    OMOPCOLON1988928 = "OMOP:1988928",
    /** SNOMED Neutrophil count in blood */
    OMOPCOLON37208699 = "OMOP:37208699",
    /** SNOMED N terminal pro-brain natriuretic peptide level */
    OMOPCOLON4189511 = "OMOP:4189511",
    /** SNOMED Plasma N-terminal pro B-type natriuretic peptide concentration measurement | NT pro BNP */
    OMOPCOLON44812009 = "OMOP:44812009",
    /** SNOMED Serum N-terminal pro B-type natriuretic peptide concentration measurement | NT pro BNP */
    OMOPCOLON44812008 = "OMOP:44812008",
    /** LOINC CD62P cells/cells in Blood | CD62P cells/100 cells in Blood */
    OMOPCOLON3007356 = "OMOP:3007356",
    /** SNOMED Potassium measurement */
    OMOPCOLON4245152 = "OMOP:4245152",
    /** LOINC Potassium [Mass/volume] in Blood */
    OMOPCOLON21490733 = "OMOP:21490733",
    /** SNOMED QRS complex - finding */
    OMOPCOLON4273021 = "OMOP:4273021",
    /** SNOMED Red blood cell count | RBC */
    OMOPCOLON4030871 = "OMOP:4030871",
    /** LOINC How many hours do you normally sleep [DI-PAD] */
    OMOPCOLON40768653 = "OMOP:40768653",
    /** SNOMED Sodium measurement */
    OMOPCOLON4097430 = "OMOP:4097430",
    /** LOINC Sodium [Mass/volume] in Specimen */
    OMOPCOLON36303745 = "OMOP:36303745",
    /** SNOMED Oxygen saturation measurement | SpO2 */
    OMOPCOLON4020553 = "OMOP:4020553",
    /** oxygen saturation | The amount of oxygen bound to hemoglobin in the blood expressed as a percentage of the maximal binding capacity. */
    CMOCOLON0001324 = "CMO:0001324",
    /** SNOMED Body temperature */
    OMOPCOLON4302666 = "OMOP:4302666",
    /** LOINC Tumor necrosis factor alpha [Mass/volume] in Serum or Plasma | Tumor necrosis factor.alpha [Mass/volume] in Serum or Plasma | TNFa */
    OMOPCOLON3004282 = "OMOP:3004282",
    /** LOINC Tumor necrosis factor receptor superfamily member 1A [Mass/volume] in Serum or Plasma | TNFa-R1 */
    OMOPCOLON46235360 = "OMOP:46235360",
    /** SNOMED Total cholesterol measurement */
    OMOPCOLON4008265 = "OMOP:4008265",
    /** SNOMED Triglycerides measurement */
    OMOPCOLON4032789 = "OMOP:4032789",
    /** SNOMED Estimated intake of vegetable servings in 24 hours */
    OMOPCOLON37311566 = "OMOP:37311566",
    /** SNOMED von Willebrand factor antigen level */
    OMOPCOLON4252203 = "OMOP:4252203",
    /** SNOMED Waist circumference */
    OMOPCOLON4172830 = "OMOP:4172830",
    /** SNOMED White blood cell count | WBC */
    OMOPCOLON4298431 = "OMOP:4298431",
    /** LOINC Erythrocyte sedimentation rate [Velocity] in Red Blood Cells | Erythrocyte sedimentation rate */
    OMOPCOLON3015183 = "OMOP:3015183",
    /** SNOMED pH measurement, arterial */
    OMOPCOLON4097822 = "OMOP:4097822",
    /** SNOMED pH measurement, venous */
    OMOPCOLON4315792 = "OMOP:4315792",
    /** SNOMED Plasma fasting HDL cholesterol measurement */
    OMOPCOLON4041720 = "OMOP:4041720",
    /** SNOMED Plasma fasting LDL cholesterol measurement */
    OMOPCOLON4041721 = "OMOP:4041721",
    /** SNOMED Plasma fasting triglyceride measurement */
    OMOPCOLON4041722 = "OMOP:4041722",
    /** SNOMED Serum fasting HDL cholesterol measurement */
    OMOPCOLON4041557 = "OMOP:4041557",
    /** SNOMED Serum fasting LDL cholesterol measurement */
    OMOPCOLON4042061 = "OMOP:4042061",
    /** SNOMED Serum fasting total cholesterol */
    OMOPCOLON44791053 = "OMOP:44791053",
    /** SNOMED Serum fasting triglyceride measurement */
    OMOPCOLON4042590 = "OMOP:4042590",
    /** SNOMED Plasma total cholesterol level */
    OMOPCOLON4190897 = "OMOP:4190897",
    /** LOINC Albumin/Creatinine [Ratio] in 24 hour Urine | uACR */
    OMOPCOLON46235897 = "OMOP:46235897",
    /** SNOMED FVC post bronchodilator percentage change | FVC (forced vital capacity) post bronchodilator percentage change */
    OMOPCOLON44811087 = "OMOP:44811087",
    /** SNOMED Forced expired volume in 1 second percentage change post bronchodilator | FEV1 */
    OMOPCOLON44813037 = "OMOP:44813037",
    /** LOINC FEV1/FVC percent change post bronchodilator */
    OMOPCOLON42868473 = "OMOP:42868473",
    /** 8-epi-prostaglandin F2alpha amount in urine | The amount of a 8-epi-prostaglandin F2alpha when measured in urine. | 8-epi-PGF2a */
    OBACOLON2100046 = "OBA:2100046",
    /** LOINC Prostaglandin F2 alpha [Mass/volume] in Serum or Plasma */
    OMOPCOLON3022371 = "OMOP:3022371",
    /** amount of 1-alkyl-2-acetylglycerophosphocholine esterase activity in blood | The amount of a 1-alkyl-2-acetylglycerophosphocholine esterase activity when measured in blood. | LP-PLA2 */
    OBACOLON2100055 = "OBA:2100055",
    /** albumin to creatinine ratio in urine | A compound attribute that is the ratio of urine albumin amount to urine creatinine amount. | uACR */
    OBACOLON2100053 = "OBA:2100053",
    /** amount of albumin in blood | The amount of a albumin when measured in blood. */
    OBACOLON2060178 = "OBA:2060178",
    /** blood alanine transaminase amount | The amount of a alanine aminotransferase when measured in blood. | ALT SGPT */
    OBACOLONVT0001573 = "OBA:VT0001573",
    /** aspartate aminotransferase (human) amount in blood | The amount of a aspartate aminotransferase (human) when measured in blood. | AST SGOT */
    OBACOLON2100047 = "OBA:2100047",
    /** natriuretic peptides B amount in blood | The amount of a natriuretic peptides B when measured in blood. | BNP */
    OBACOLON2100274 = "OBA:2100274",
    /** urea nitrogen to creatinine ratio in blood | A compound attribute that is the ratio of blood urea nitrogen amount to blood creatinine amount. | BUN creatinine ratio */
    OBACOLON2100054 = "OBA:2100054",
    /** Coronary Calcium Score | A quantitative value that is the compilation of assessed size and densities of calcium deposits throughout the coronary tree. | CAC score */
    NCITCOLONC80425 = "NCIT:C80425",
    /** carotid artery intima-media region thickness | The thickness of a carotid artery intima-media region. | Carotid IMT */
    OBACOLON2090004 = "OBA:2090004",
    /** carotid artery thickness | The thickness of a carotid artery segment. */
    OBACOLON2050108 = "OBA:2050108",
    /** blood creatinine amount | The amount of a creatinine when measured in blood. */
    OBACOLONVT0005328 = "OBA:VT0005328",
    /** D-dimer (human) amount in blood | The amount of a D-dimer (human) when measured in blood. */
    OBACOLON2100048 = "OBA:2100048",
    /** Estimated Glomerular Filtration Rate | A laboratory test that estimates kidney function. It is calculated using an individual's serum creatinine measurement, age, sex, and race. Actual results are reported when the estimated glomerular filtration rate is less than 60 ml/min. | eGFR */
    NCITCOLONC110935 = "NCIT:C110935",
    /** level of coagulation factor VII in blood | The amount of a coagulation factor VII when measured in blood. */
    OBACOLON2050626 = "OBA:2050626",
    /** level of glucose in blood during fasting | The amount of a glucose when measured in blood during fasting. */
    OBACOLON2090000 = "OBA:2090000",
    /** forced expiratory volume to forced vital capacity ratio | The comparison of forced expiratory volume to forced vital capacity expressed as ratio or percentage. | FEV1/FVC */
    CMOCOLON0000241 = "CMO:0000241",
    /** forced vital capacity (FVC) | The volume of air that can be forcibly expelled from a maximally inflated lung. */
    CMOCOLON0000251 = "CMO:0000251",
    /** serum high-density lipoprotein cholesterol level | The amount of a high-density lipoprotein (HDL) cholesterol when measured in blood serum. */
    OBACOLON2045397 = "OBA:2045397",
    /** hemoglobin A1c amount in blood | The amount of a hemoglobin A1c when measured in blood. | HbA1c */
    OBACOLON2100049 = "OBA:2100049",
    /** level of insulin in blood during fasting | The amount of a insulin when measured in blood during fasting. */
    OBACOLON2090001 = "OBA:2090001",
    /** blood interleukin-1 beta amount | The amount of a interleukin-1 beta when measured in blood. | IL1b */
    OBACOLONVT0008640 = "OBA:VT0008640",
    /** blood interleukin-10 amount | The amount of a interleukin-10 when measured in blood. | IL10 */
    OBACOLONVT0008590 = "OBA:VT0008590",
    /** serum low-density lipoprotein cholesterol level | The amount of a low-density lipoprotein (LDL) cholesterol when measured in blood serum. */
    OBACOLON2045398 = "OBA:2045398",
    /** NT pro BNP | natriuretic peptides B proteolytic cleavage product level | The amount of a natriuretic peptides B proteolytic cleavage product when measured in anatomical entity. */
    OBACOLON2045349 = "OBA:2045349",
    /** tumor necrosis factor receptor superfamily member 11B amount | The amount of a tumor necrosis factor receptor superfamily member 11B when measured in anatomical entity. | OPG osteoprotegerin | TNFRSF11B */
    OBACOLON2050271 = "OBA:2050271",
    /** platelet quantity | The amount of platelets. */
    OBACOLONVT0003179 = "OBA:VT0003179",
    /** PR interval | Time between the beginning of the P wave to the beginning of the QRS complex, reflects the time the electrical impulse takes to travel from the sinus node through the AV node and entering the ventricles, used as an estimate of AV node function. */
    CMOCOLON0000233 = "CMO:0000233",
    /** QT interval | An interval measured from the onset of the QRS wave complex to the offset of the T wave. */
    CMOCOLON0000235 = "CMO:0000235",
    /** Red cell distribution width | Red blood cell distribution width (RDW or RDW-CV or RCDW and RDW-SD) is a measure of the range of variation of red blood cell (RBC) volume that is reported as part of a standard complete blood count. Usually red blood cells are a standard size of about 6-8 μm in diameter. Certain disorders, however, cause a significant variation in cell size. Higher RDW values indicate greater variation in size. Normal reference range of RDW-CV in human red blood cells is 11.5-14.5%.[1] If anemia is observed, RDW test results are often used together with mean corpuscular volume (MCV) results to determine the possible causes of the anemia. It is mainly used to differentiate an anemia of mixed causes from an anemia of a single cause. */
    EFOCOLON0009188 = "EFO:0009188",
    /** dietary sodium intake measurement | Quantification of dietary sodium intake. */
    EFOCOLON0020080 = "EFO:0020080",
    /** blood pressure trait | The pressure of blood. */
    OBACOLONVT0000183 = "OBA:VT0000183",
    /** troponin complex amount in blood | The amount of a troponin complex when measured in blood. | troponin all types */
    OBACOLON2100051 = "OBA:2100051",
    /** waist to hip ratio | A compound attribute that is the ratio of waist circumference to hip circumference. */
    OBACOLON2100052 = "OBA:2100052",
    /** LOINC Urea nitrogen [Mass/volume] in Serum or Plasma | BUN */
    OMOPCOLON3013682 = "OMOP:3013682",
    /** LOINC Brachial artery Systolic blood pressure */
    OMOPCOLON3003205 = "OMOP:3003205",
    /** LOINC Brachial artery Diastolic blood pressure */
    OMOPCOLON3010404 = "OMOP:3010404",
    /** LOINC Systolic blood pressure Posterior tibial artery/Brachial artery */
    OMOPCOLON3016205 = "OMOP:3016205",
    /** LOINC Systolic blood pressure Posterior tibial artery - right/Brachial artery */
    OMOPCOLON3010175 = "OMOP:3010175",
    /** LOINC Systolic blood pressure Posterior tibial artery - left/Brachial artery */
    OMOPCOLON3000848 = "OMOP:3000848",
    /** LOINC Systolic blood pressure Brachial artery - right/Brachial artery */
    OMOPCOLON3021627 = "OMOP:3021627",
    /** LOINC Systolic blood pressure--sitting */
    OMOPCOLON3018586 = "OMOP:3018586",
    /** LOINC Systolic blood pressure--standing */
    OMOPCOLON3035856 = "OMOP:3035856",
    /** LOINC Systolic blood pressure--supine */
    OMOPCOLON3009395 = "OMOP:3009395",
    /** blood albumin amount | The amount of a albumin type when measured in blood. */
    OBACOLONVT0000199 = "OBA:VT0000199",
    /** LOINC Lactate [Moles/volume] in Serum or Plasma */
    OMOPCOLON3014111 = "OMOP:3014111",
    /** SNOMED Cardiac troponin I mass concentration in plasma */
    OMOPCOLON37208543 = "OMOP:37208543",
    /** LOINC | % Change FVC | FVC percent change Respiratory system */
    OMOPCOLON42868471 = "OMOP:42868471",
    /** SNOMED | ankle brachial index | Ankle brachial pressure index */
    OMOPCOLON40489833 = "OMOP:40489833",
    /** basophil percentage | Basophils/100 leukocytes in Blood */
    OMOPCOLON3022096 = "OMOP:3022096",
    /** basophil percentage | Percentage of WBC that is basophils | basophil ratio */
    OBACOLON2045390 = "OBA:2045390",
    /** LOINC | Deceleration time | Blood flow deceleration time during diastole */
    OMOPCOLON37057122 = "OMOP:37057122",
    /** SNOMED | DLCO | Carbon monoxide diffusing capacity measurement */
    OMOPCOLON4265529 = "OMOP:4265529",
    /** LOINC | E/A ratios | Left ventricular E-wave/A-wave by US */
    OMOPCOLON40762222 = "OMOP:40762222",
    /** SNOMED | Ejection fraction | Left ventricular ejection fraction */
    OMOPCOLON4108582 = "OMOP:4108582",
    /** LOINC | eosinophil percentage | Eosinophils/100 leukocytes in Blood */
    OMOPCOLON3006504 = "OMOP:3006504",
    /** FEV0.5 | FEV.5 */
    OMOPCOLON3021930 = "OMOP:3021930",
    /** SNOMED | FEV0.75 | Forced expired volume in 0.75 seconds */
    OMOPCOLON4089936 = "OMOP:4089936",
    /** SNOMED | FEV1/FEV6 | Forced expiratory volume in one second/Forced expiratory volume in six seconds ratio */
    OMOPCOLON45765566 = "OMOP:45765566",
    /** SNOMED | FEV1/FVC, post-bronchodilator | Forced vital capacity (FVC) after bronchodilation */
    OMOPCOLON4248526 = "OMOP:4248526",
    /** FEV3 */
    OMOPCOLON37072486 = "OMOP:37072486",
    /** FEV6 */
    OMOPCOLON40768346 = "OMOP:40768346",
    /** Forced Expiratory Flow 25% | FEF 25% */
    OMOPCOLON37060340 = "OMOP:37060340",
    /** LOINC | Forced Expiratory Flow 25%-75% | Gas flow FEV 25%-75% */
    OMOPCOLON3011417 = "OMOP:3011417",
    /** Forced Expiratory Flow 50% | FEF 50% */
    OMOPCOLON37043929 = "OMOP:37043929",
    /** SNOMED | Forced Expiratory Flow 75% | Maximum expiratory flow rate at 75 percent of vital capacity */
    OMOPCOLON4089939 = "OMOP:4089939",
    /** LOINC | Forced Expiratory Time FET */
    OMOPCOLON40768506 = "OMOP:40768506",
    /** Forced Expiratory Volume in 1 sec, post-bronchodilator | Post-bronchodilator forced expiratory volume in 1 second (FEV1) attempt */
    OMOPCOLON1006339 = "OMOP:1006339",
    /** Fractional shortening */
    OMOPCOLON37057590 = "OMOP:37057590",
    /** GCS Eye | Glasgow coma score eye opening */
    OMOPCOLON3016335 = "OMOP:3016335",
    /** GCS Motor | Glasgow coma score motor */
    OMOPCOLON3008223 = "OMOP:3008223",
    /** GCS Verbal | Glasgow coma score verbal */
    OMOPCOLON3009094 = "OMOP:3009094",
    /** hdl2 | Cholesterol in HDL 2 [Mass/volume] in Serum or Plasma */
    OMOPCOLON3009718 = "OMOP:3009718",
    /** hdl3 | Cholesterol in HDL 3 [Mass/volume] in Serum or Plasma */
    OMOPCOLON3023574 = "OMOP:3023574",
    /** LOINC | Left Atrial Volume Index | Left atrial End-systolic volume (by US.2D+Calculated by biplane area-length method)/Body surface area */
    OMOPCOLON21494019 = "OMOP:21494019",
    /** LVEDD | Internal diameter minor axis diastole | Heart ventricle - left | Cardiac ultrasound */
    OMOPCOLON37076446 = "OMOP:37076446",
    /** LVESD | Internal diameter minor axis systole | Heart ventricle - left | Cardiac ultrasound */
    OMOPCOLON37050322 = "OMOP:37050322",
    /** LOINC | LVEDV | Left ventricular End diastolic volume */
    OMOPCOLON21490770 = "OMOP:21490770",
    /** LOINC | LVESV | Left ventricular End systolic volume */
    OMOPCOLON21490771 = "OMOP:21490771",
    /** LOINC | monocyte percentage | Monocytes/100 leukocytes in Blood */
    OMOPCOLON3019069 = "OMOP:3019069",
    /** SNOMED | Pack years */
    OMOPCOLON4151768 = "OMOP:4151768",
    /** SNOMED | Peak Expiratory Flow Rate */
    OMOPCOLON4087260 = "OMOP:4087260",
    /** LOINC | pH of blood */
    OMOPCOLON3010421 = "OMOP:3010421",
    /** LOINC | Predicted FEV0.5 | FEV.5 Predicted */
    OMOPCOLON3016527 = "OMOP:3016527",
    /** LOINC | Predicted FEV3 | FEV3 Predicted */
    OMOPCOLON3040436 = "OMOP:3040436",
    /** LOINC | Predicted FEV6 | FEV6 Predicted */
    OMOPCOLON40768347 = "OMOP:40768347",
    /** LOINC | Procalcitonin | Procalcitonin [Mass/volume] in Serum or Plasma */
    OMOPCOLON3046279 = "OMOP:3046279",
    /** LOINC | RDI Respiratory Disturbance Index */
    OMOPCOLON1175351 = "OMOP:1175351",
    /** SNOMED | RER | Respiratory quotient */
    OMOPCOLON4253820 = "OMOP:4253820",
    /** SNOMED | RVSP | Right ventricular systolic pressure */
    OMOPCOLON4081030 = "OMOP:4081030",
    /** LOINC | SHBG | Sex hormone binding globulin [Moles/volume] in Serum or Plasma */
    OMOPCOLON3004248 = "OMOP:3004248",
    /** LOINC | Six minute walk test */
    OMOPCOLON40766814 = "OMOP:40766814",
    /** SNOMED | Slow Vital Capacity SVC */
    OMOPCOLON4308122 = "OMOP:4308122",
    /** SNOMED | Stroke volume */
    OMOPCOLON4231869 = "OMOP:4231869",
    /** LOINC | TAPSE | Tricuspid valve annulus Excursion distance during systole by US.M-mode */
    OMOPCOLON46236797 = "OMOP:46236797",
    /** SNOMED | VCO2 | Carbon dioxide output */
    OMOPCOLON4089153 = "OMOP:4089153",
    /** SNOMED | VE | Minute volume */
    OMOPCOLON4353621 = "OMOP:4353621",
    /** LOINC | VE/VCO2 | Ventilatory equivalent for carbon dioxide --W exercise */
    OMOPCOLON1002430 = "OMOP:1002430",
    /** LOINC | VLDL | Cholesterol in VLDL [Mass/volume] in Serum or Plasma */
    OMOPCOLON3007352 = "OMOP:3007352",
    /** LOINC | VO2 max | Oxygen consumption (VO2) --peak */
    OMOPCOLON1259612 = "OMOP:1259612",
    /** SNOMED | VO2 | Oxygen uptake */
    OMOPCOLON4090647 = "OMOP:4090647",
    /** SNOMED | MVV | Maximum voluntary ventilation */
    OMOPCOLON4089932 = "OMOP:4089932",
    /** LOINC | E | Blood flow velocity E-wave */
    OMOPCOLON37065791 = "OMOP:37065791",
    /** LOINC | HR max | Maximum heart rate */
    OMOPCOLON3966129 = "OMOP:3966129",
    /** SNOMED | RHR | Resting heart rate */
    OMOPCOLON40481601 = "OMOP:40481601",
    /** DLCO | Diffusing Capacity of the Lungs for Carbon Monoxide | Carbon Monoxide Diffusing Capability Test */
    NCITCOLONC38083 = "NCIT:C38083",
    /** eosinophil percentage | Percentage of WBC that is eosinophils | eosinophil ratio */
    OBACOLON2045391 = "OBA:2045391",
    /** FEV1/FVC, post-bronchodilator | FEV1/FVC Post-Bronchodilator */
    NCITCOLONC159318 = "NCIT:C159318",
    /** Forced Expiratory Flow 25%-75% | airflow in L/s for the exhalation between 25% to 75% completed | Forced Expiratory Flow at 25-75 Percent */
    NCITCOLONC119545 = "NCIT:C119545",
    /** Forced Expiratory Time FET | Time to fully exhale a breath */
    NCITCOLONC201471 = "NCIT:C201471",
    /** Interleukin 18 in blood | blood interleukin-18 amount */
    OBACOLONVT0008634 = "OBA:VT0008634",
    /** Peak Expiratory Flow Rate | at maximal exhalation, peak flow in L/s */
    NCITCOLONC41372 = "NCIT:C41372",
    /** Percent Predicted Forced Expiratory Volume in 1 sec | Percent Predicted Forced Expiratory Volume in 1 Second */
    NCITCOLONC112376 = "NCIT:C112376",
    /** Percent Predicted Forced Vital Capacity */
    NCITCOLONC112381 = "NCIT:C112381",
    /** Respiratory rate | number of breaths a person takes per minute | respiratory gaseous exchange by respiratory system frequency */
    OBACOLON0004159 = "OBA:0004159",
    /** TNFR2 in blood | amount of tumor necrosis factor receptor superfamily member 1B (human) in blood */
    OBACOLON2052724 = "OBA:2052724",
    /** VLDL | very low density lipoprotein | blood VLDL cholesterol amount */
    OBACOLONVT0005144 = "OBA:VT0005144",
    /** Heart wall thickness */
    OBACOLON2050102 = "OBA:2050102",
};
/**
* Values describing the types of Education Attainment observed in an Observation.
*/
export enum EducationalAttainmentObservationTypeEnum {
    
    number_8TH_GRADE_OR_LESS = "OMOP:1990362",
    HIGH_SCHOOL_NO_DIPLOMA = "OMOP:1990281",
    HIGH_SCHOOL_GRADUATE_GED = "OMOP:37079292",
    SOME_COLLEGE_OR_TECH_NO_DEGREE = "OMOP:45882538",
    COLLEGE_OR_TECH_WITH_DEGREE = "OMOP:45884846",
    MASTERS_OR_DOCTORAL_DEGREE = "OMOP:45880652",
    /** Educational attainment is unknown or not reported. */
    UNKNOWN = "OMOP:45877986",
    GREATER_THAN_HIGH_SCHOOL_OR_EQUIVALENT = "OMOP:37079441",
};
/**
* Values describing the types of Smoking Status observed in an Observation.
*/
export enum SmokingStatusObservationTypeEnum {
    
    CURRENT_SMOKER = "OMOP:40766945",
    FORMER_SMOKER = "OMOP:45883458",
    NEVER_SMOKED = "OMOP:45883537",
    UNKNOWN_IF_EVER_SMOKED = "OMOP:45885135",
};
/**
* Values describing occupation types.
*/
export enum OccupationTypeEnum {
    
    /** LOINC | Architecture and Engineering Occupations */
    OMOPCOLON36311194 = "OMOP:36311194",
    /** LOINC | Arts, Design, Entertainment, Sports, and Media */
    OMOPCOLON36309675 = "OMOP:36309675",
    /** LOINC | Building and Grounds Cleaning and Maintenance */
    OMOPCOLON36310459 = "OMOP:36310459",
    /** LOINC | Business and Financial Operations Occupations */
    OMOPCOLON36308234 = "OMOP:36308234",
    /** LOINC | Community and Social Services Occupations */
    OMOPCOLON36308579 = "OMOP:36308579",
    /** LOINC | Computer and Mathematical Occupations */
    OMOPCOLON36309431 = "OMOP:36309431",
    /** LOINC | Construction and Extraction Occupations */
    OMOPCOLON36307566 = "OMOP:36307566",
    /** LOINC | Education, Training, and Library Occupations */
    OMOPCOLON36310455 = "OMOP:36310455",
    /** LOINC | Farming, Fishing, and Forestry Occupations */
    OMOPCOLON36307977 = "OMOP:36307977",
    /** LOINC | Food Preparation and Serving Related */
    OMOPCOLON36307878 = "OMOP:36307878",
    /** LOINC | Healthcare Practititioners and Technical Occupations */
    OMOPCOLON36308137 = "OMOP:36308137",
    /** LOINC | Healthcare Support Occupations */
    OMOPCOLON36307824 = "OMOP:36307824",
    /** LOINC | Installation, Maintenance, and Repair Occupations */
    OMOPCOLON36308876 = "OMOP:36308876",
    /** LOINC | Legal Occupations */
    OMOPCOLON36307876 = "OMOP:36307876",
    /** LOINC | Life, Physical, and Social Science Occupations */
    OMOPCOLON36308008 = "OMOP:36308008",
    /** LOINC | Management Occupations */
    OMOPCOLON36310392 = "OMOP:36310392",
    /** LOINC | Military Specific Occupations */
    OMOPCOLON36309362 = "OMOP:36309362",
    /** LOINC | Office and Administrative Support Occupations */
    OMOPCOLON36307554 = "OMOP:36307554",
    /** LOINC | Personal Care and Service Occupations */
    OMOPCOLON36309317 = "OMOP:36309317",
    /** LOINC | Production Occupations */
    OMOPCOLON36310607 = "OMOP:36310607",
    /** LOINC | Protective Service Occupations */
    OMOPCOLON36309614 = "OMOP:36309614",
    /** LOINC | Sales and Related Occupations */
    OMOPCOLON36310875 = "OMOP:36310875",
    /** LOINC | Transportation and Material Moving Occupations */
    OMOPCOLON36309959 = "OMOP:36309959",
    /** Unknown | Not known, not observed, not recorded, or refused. */
    OMOPCOLON8552 = "OMOP:8552",
};
/**
* A constrained set of enumerative values containing the ICD-10 diagnoses.
*/
export enum CauseOfDeathEnum {
    
};
/**
* Values describing types of research projects.
*/
export enum ResearchProjectTypeEnum {
    
    /** Consortium */
    CONSORTIUM = "CONSORTIUM",
    /** Study */
    STUDY = "STUDY",
};
/**
* Values describing the body position of a patient during a measurement or observation.
*/
export enum BodyPositionEnum {
    
    /** The patient is in a sitting position during the measurement or observation. */
    SITTING_POSITION = "SITTING_POSITION",
    /** The patient is in a standing position during the measurement or observation. */
    ORTHOSTATIC_BODY_POSITION = "ORTHOSTATIC_BODY_POSITION",
    /** The patient is lying on their back during the measurement or observation. */
    SUPINE_BODY_POSITION = "SUPINE_BODY_POSITION",
    /** The patient is lying on their stomach during the measurement or observation. */
    PRONE_BODY_POSITION = "PRONE_BODY_POSITION",
};
/**
* Constrainted values to be used in value_enums for Observations
*/
export enum BaseObservationValueEnum {
    
};
/**
* A constrained set of enumerative values describing the relative timing of an activity.
*/
export enum RelativeTimingEnum {
    
    /** Occurring later than */
    AFTER = "AFTER",
    /** Occurring prior to */
    BEFORE = "BEFORE",
    /** Occurring simultaneous to */
    CONCURRENT_WITH = "CONCURRENT_WITH",
};
/**
* A constrained set of enumerative values describing the type of personnel performing a measurement.
*/
export enum MeasuredByPersonnelTypeEnum {
    
    /** A medical doctor (MD) or doctor of osteopathic medicine (DO) who is licensed to practice medicine and provide healthcare services. */
    PHYSICIAN = "PHYSICIAN",
    /** A registered nurse (RN), licensed practical nurse (LPN), or other nursing professional who provides patient care and support under the supervision of a physician or independently within their scope of practice. */
    NURSE = "NURSE",
    /** A healthcare worker trained to perform specific technical tasks, such as laboratory tests, imaging procedures, or medical equipment operation, but who does not have the full scope of practice of a physician or nurse. */
    TECHNICIAN = "TECHNICIAN",
    /** Any other type of healthcare professional involved in performing an activity, such as a physical therapist, occupational therapist, pharmacist, or social worker. */
    OTHER_HEALTHCARE_PROFESSIONAL = "OTHER_HEALTHCARE_PROFESSIONAL",
};
/**
* A constrained set of enumerative values describing types of activities.
*/
export enum ActivityTypeEnum {
    
    /** The act of taking one or more medication in the class of "antihyperlipidemics" */
    ANTIHYPERLIPIDEMICS_MEDICATION_USE = "ANTIHYPERLIPIDEMICS_MEDICATION_USE",
    /** The act of taking one or more medication in the class of "bronchodilators" */
    BRONCHODILATOR_MEDICATION_USE = "BRONCHODILATOR_MEDICATION_USE",
    /** The act of taking one or more medication used in control of diabetes */
    DIABETES_MEDICATION_USE = "DIABETES_MEDICATION_USE",
    /** Abstaining from intake of food or liquid */
    FASTING = "FASTING",
    /** A therapeutic or diagnostic procedure undertaken in the context of healthcare or research */
    MEDICAL_PROCEDURE = "MEDICAL_PROCEDURE",
    /** The act of engaging in aerobic movement (e.g., brisk walking, running) */
    PHYSICAL_ACTIVITY = "PHYSICAL_ACTIVITY",
    /** The act of sleeping or being in a state of rest */
    SLEEP = "SLEEP",
};
/**
* A constrained set of enumerative values describing qualifiers of a measurement.
*/
export enum MeasurementQualifierEnum {
    
    /** An average of measurements taken across a time period or under specific conditions */
    AVERAGE = "AVERAGE",
    /** The minimum value among measurements taken across a time period or under specific conditions */
    MINIMUM = "MINIMUM",
    /** The maximum value among measurements taken across a time period or under specific conditions */
    MAXIMUM = "MAXIMUM",
    /** The sum of measurements taken across a time period or under specific conditions */
    SUM = "SUM",
    /** The first measurement taken in a series of measurements across a time period or under specific conditions */
    FIRST_MEASUREMENT = "FIRST_MEASUREMENT",
    /** The last measurement taken in a series of measurements across a time period or under specific conditions */
    LAST_MEASUREMENT = "LAST_MEASUREMENT",
};
/**
* A constrained set of enumerative values describing operators that can be applied to a quantity.
*/
export enum QuantityOperatorEnum {
    
    /** The quantity is less than a specified value */
    LESS_THAN = "LESS_THAN",
    /** The quantity is less than or equal to a specified value */
    LESS_THAN_OR_EQUAL_TO = "LESS_THAN_OR_EQUAL_TO",
    /** The quantity is equal to a specified value */
    EQUAL_TO = "EQUAL_TO",
    /** The quantity is greater than or equal to a specified value */
    GREATER_THAN_OR_EQUAL_TO = "GREATER_THAN_OR_EQUAL_TO",
    /** The quantity is greater than a specified value */
    GREATER_THAN = "GREATER_THAN",
};
/**
* A constrained set of enumerative values describing social determinants of health measurement variables.
*/
export enum SdohEnum {
    
    /** The sum of the income of all family members 15 years and older living in the household over 12 months, before taxes */
    FAMILY_INCOME = "OMOP:4076114",
    /** The highest level of education that an individual has completed */
    EDUCATIONAL_ATTAINMENT = "OMOP:4022643",
    /** Current type of work participant does to make money */
    OCCUPATION = "OMOP:36203487",
};


/**
 * Any resource that has its own identifier
 */
export interface Entity {
    /** The 'logical' identifier of the entity within the system of record.  The simple value of this attribute stands for an identifier of this data object within the system, it can be used as a reference from other objects within the same system (i.e. primary and foreign keys), and it should be unique per type of object. The same data object copied to a different system will likely have a different "id" in the new system since "id" values are system specific and do not represent persistent business identifiers. Business identifiers are assigned outside the information system and are captured in the "identifier" field. The "id" field is more likely to be a serially or randomly generated value that is assigned to the data object as it is created in a system. */
    id: string,
}


/**
 * Administrative information about an individual or animal receiving care or other health-related services.
 */
export interface Person extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** The scientific binomial name for the species of the Person (e.g. Homo sapiens, Mus musculus, etc.). Values should be derived from the NCBI organismal taxonomy (http://purl.obolibrary.org/obo/ncbitaxon.owl). */
    species?: string,
    /** A label given to a group of animals homogeneous in appearance and other characteristics that distinguish it from other animals of the same species. Values should be derived from the Vertebrate Breed Ontology (http://purl.obolibrary.org/obo/vbo.owl). */
    breed?: string,
    /** Numeric value to represent the calendar year in which an individual was born. */
    year_of_birth?: number,
    /** Coded value indicating the state or condition of being living or deceased; also includes the case where the vital status is unknown. */
    vital_status?: string,
    /** The age of an individual at the time of death, expressed in days since birth */
    age_at_death?: number,
    /** Numeric value to represent the calendar year in which an individual died. */
    year_of_death?: number,
    /** Coded value indicating the circumstance or condition that results in the death of the individual. */
    cause_of_death?: CauseOfDeath[],
}


/**
 * Demographics about an individual or animal receiving care or other health-related services.
 */
export interface Demography extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** A reference to the Participant that is associated with this record. */
    associated_participant: ParticipantId,
    /** A reference to the Visit that is associated with this record. */
    associated_visit?: VisitId,
    /** The biologic character or quality that distinguishes male and female from one another as expressed by analysis of the person's gonadal, morphologic (internal and external), chromosomal, and hormonal characteristics. Individuals where these characteristics do not all clearly align with either male or female are often considered intersex. */
    sex?: string,
    /** A sociopolitically constructed system for classifying human beings according to claims of shared heritage often based on perceived cultural similarities (e.g., language, religion, beliefs); the system varies globally. The provided values are based on the categories defined by the U.S. Office of Management and Business and used by the U.S. Census Bureau and include only the options “Hispanic or Latino” and “Not Hispanic or Latino.” */
    ethnicity?: string,
    /** A sociopolitically constructed system for classifying human beings according to subjective beliefs about shared ancestry based on perceived innate biological similarities; the system varies globally. The provided values are based on the categories defined by the U.S. Office of Management and Business and used by the U.S. Census Bureau. */
    race?: string,
}


/**
 * A Participant is the entity of interest in a research study, typically a human being or an animal, but can also be a device, group of humans or animals, or a tissue sample. Human research subjects are usually not traceable to a particular person to protect the subject’s privacy.
 */
export interface Participant extends Entity {
    /** A reference to the Person that is associated with this record. */
    associated_person: PersonId,
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** A free text field to capture additional info/explanation about the research subject. */
    description?: string,
    /** A reference to the Study(s) of which this Participant is a member */
    member_of_research_study: ResearchStudyId,
    /** The age in days of the Participant at the index_timepoint */
    age_at_index?: number,
    /** The text term used to describe the reference or anchor date used for date obfuscation, where a single date is obscured by creating one or more date ranges in relation to this date. */
    index_timepoint?: string,
    /** The Organization through which a subject was enrolled on a ResearchStudy. */
    originating_site?: OrganizationId,
    /** The arm(s) of the study on which the Participant is enrolled */
    study_arm?: string[],
    /** Data Use Restrictions that are used to indicate permissions/restrictions for datasets and/or materials, and relates to the purposes for which datasets and/or material might be removed, stored or used. Based on the Data Use Ontology : see http://www.obofoundry.org/ontology/duo.html */
    consents?: ConsentId[],
}


/**
 * A process where a researcher or organization plans and then executes a series of steps intended to increase the field of healthcare-related knowledge. This includes studies of safety, efficacy, comparative effectiveness and other information about medications, devices, therapies and other interventional and investigative techniques. A ResearchStudy involves the gathering of information about human or animal subjects.
 */
export interface ResearchStudy extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** An unabridged name of a research program, project, or study. */
    name: string,
    /** An abbreviated name of a research program, project, or study. */
    name_shortened?: string,
    /** An unabridged description of a research program, project, or study. */
    description?: string,
    /** An abbreviated description of a research program, project, or study. */
    description_shortened?: string,
    /** An entity that is responsible for the initiation, management, and/or financing of a research project. */
    sponsor?: string,
    /** The time period demarcating the years between the start and end of the ResearchStudy (e.g., 2020-2021). */
    year_range?: TimePeriod,
    /** The accession number of the research study with the accession authority */
    accession_number?: string,
    /** The accession authority for the research study. */
    accession_authority?: string,
    /** The version number of the ResearchStudy */
    version?: string,
    /** A URL address for a resource that provides information about a research program, project, or study. */
    url?: string,
    /** A reference to a parent ResearchStudy (e.g. a link to the overarching CPTAC ResearchStudy from a substudy of CPTAC) */
    part_of?: ResearchStudyId,
    /** The 'type' of ResearchStudy represented by this object (e.g. 'Consortium', 'Study') */
    research_project_type: string,
    /** The name of the overarching research program under which this ResearchStudy is conducted (e.g. 'Heartshare', 'TOPMed', etc.) */
    program: string,
    /** A collection of timepoint observations that are relevant to research projects (e.g. date of IACUC approval, date of IRB approval, date of embargo end, etc.) */
    associated_timepoint?: TimePoint[],
    /** The investigator or investigators leading a project. */
    principal_investigator: string[],
    /** Data Use Restrictions that are used to indicate permissions/restrictions for datasets and/or materials, and relates to the purposes for which datasets and/or material might be removed, stored or used. Based on the Data Use Ontology : see http://www.obofoundry.org/ontology/duo.html */
    consents?: ConsentId[],
}


/**
 * An entity that can be used to capture consent code and other relevant data about consent for a study.
 */
export interface Consent extends Entity {
    /** Data Use Restrictions that are used to indicate permissions/restrictions for datasets and/or materials, and relates to the purposes for which datasets and/or material might be removed, stored or used. Based on the Data Use Ontology : see http://www.obofoundry.org/ontology/duo.html */
    consent_code: string,
    /** The point in time from which the consent record is valid. */
    valid_from?: TimePoint,
    /** The point in time after which the consent record is invalid. */
    valid_to?: TimePoint,
}


/**
 * Events where Persons engage with the healthcare system for a duration of time. They are often also called “Encounters”. Visits are defined by a configuration of circumstances under which they occur, such as (i) whether the patient comes to a healthcare institution, the other way around, or the interaction is remote, (ii) whether and what kind of trained medical staff is delivering the service during the Visit, and (iii) whether the Visit is transient or for a longer period involving a stay in bed. (OMOP)
 */
export interface Visit extends Entity {
    /** A reference to the Participant that is associated with this record. */
    associated_participant: ParticipantId,
    /** A free text field or label used to refer to the visit. */
    name?: string,
    /** A value representing the kind (or category) of visit, like inpatient or outpatient. */
    visit_category: string,
    /** The age of the Participant (in days) at the start of the Visit. */
    age_at_visit_start?: number,
    /** The age of the Participant (in days) at the end of the Visit. */
    age_at_visit_end?: number,
    /** The time period demarcating the years between the start and end of the Visit (e.g., 2020-2021). */
    year_range?: TimePeriod,
    /** A value representing the provenance of the visit record, or where the record comes from. */
    visit_provenance: string,
}


/**
 * A grouping of people or organizations with a common purpose such as a data coordinating center, an university, or an institute within a university.
 */
export interface Organization extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** The full legal name by which the organization is known (e.g. 'National Cancer Institute') */
    name: string,
    /** A secondary name for the organization such as a short name or abbreviation (e.g. 'NCI') */
    alias?: string,
    /** The type of the organization (e.g. 'Cancer Genome Characterization Center') */
    organization_type?: string,
}


/**
 * A structured representation of a single point in time that allows direct/explicit declaration as a dateTime, specification in terms of offset from a defined index, or description of an event type as a proxy for the time point when it occurred.
 */
export interface TimePoint {
    /** An explicitly specified timepoint described in terms of a date and optionally a time on that date. */
    date_time?: string,
    /** Another TimePoint from which this point is offset. */
    index_time_point?: TimePoint,
    /** A quantity of time that, together with the index date or event, can be used to derive a specific timepoint. */
    offset_from_index?: number,
    /** An event that occurred at the point in time specified by this TimePoint. */
    event_type?: string,
}


/**
 * A period of time between a start and end time point.
 */
export interface TimePeriod {
    /** When a period of time started. */
    period_start?: TimePoint,
    /** When a period of time ended. */
    period_end?: TimePoint,
}


/**
 * A holder for ResearchStudy objects
 */
export interface ResearchStudyCollection extends Entity {
    /** The ResearchStudy records held by this collection. */
    entries: {[index: ResearchStudyId]: ResearchStudy },
}


/**
 * A Questionnaire is an organized collection of questions intended to solicit information from patients, providers or other individuals involved in the healthcare domain. They may be simple flat lists of questions or can be hierarchically organized in groups and sub-groups, each containing questions. The Questionnaire defines the questions to be asked, how they are ordered and grouped, any intervening instructional text and what the constraints are on the allowed answers. The results of a Questionnaire can be communicated using the QuestionnaireResponse. (FHIR) A Questionnaire is not tied to a Participant; a published instrument such as the CES-D is defined once and shared by every study and QuestionnaireResponse that uses it.
 */
export interface Questionnaire extends Entity {
    /** Standard identifiers for the instrument, such as a LOINC panel code for a published questionnaire. Leave empty for study-specific questionnaires that have no external identifier. */
    identity?: string[],
    /** Name for this Questionnaire (computer friendly) */
    name?: string,
    /** Name for this Questionnaire (human friendly) */
    title?: string,
    /** Natural language description of the Questionnaire */
    description?: string,
    /** Canonical identifier for this Questionnaire, represented as an absolute URI (globally unique) */
    url?: string,
    /** The identifier that is used to identify this version of the questionnaire when it is referenced in a specification, model, design or instance. This is an arbitrary value managed by the questionnaire author and is not expected to be globally unique. For example, it might be a timestamp (e.g. yyyymmdd) if a managed version is not available. There is also no expectation that versions can be placed in a lexicographical sequence. */
    version?: string,
    /** Name of the publisher/steward (organization or individual) of this Questionnaire */
    publisher?: string,
    /** Textual description of any use and/or publishing restrictions */
    copyright?: string,
    /** Copyright holder and year(s) */
    copyright_label?: string,
    /** The language(s) in which questions are presented. */
    language?: string[],
    /** A collection of QuestionnaireItem objects which encapsulate the question being asked. The items are nested in the Questionnaire and keep their own ids, so a QuestionnaireResponseItem can refer to the question it answers. */
    items: QuestionnaireItem[],
}


/**
 * QuestionnaireItem defines a question or section within the Questionnaire
 */
export interface QuestionnaireItem extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** The order of the item within the Questionnaire */
    ordinality?: number,
    /** Name for group or question text */
    text: string,
    /** Corresponding concept for this item in a terminology */
    code?: string,
    /** A reference to a parent QuestionnaireItem. */
    part_of?: QuestionnaireItemId,
}


/**
 * QuestionnaireResponse provides a complete or partial list of answers to a set of questions filled when responding to a questionnaire. (FHIR)
 */
export interface QuestionnaireResponse extends Entity {
    /** A reference to the Visit that is associated with this record. */
    associated_visit: VisitId,
    /** A reference to the Questionnaire that this QuestionnaireResponse answers. One Questionnaire serves every response to that instrument, whichever of its questions a participant was asked. */
    has_questionnaire: QuestionnaireId,
    /** The age (in days) of the Participant when the QuestionnaireResponse was captured. */
    age_at_response?: number,
    /** A collection of QuestionnaireResponseItem objects which encapsulate the question being asked and the response. Holds only the questions this participant answered, so a response need not cover every item of its Questionnaire (skipped or conditional questions are simply absent). May be empty when only a score derived from the response is available. */
    items?: QuestionnaireResponseItem[],
}


/**
 * QuestionnaireResponseItem provides a complete or partial list of answers to a set of questions filled when responding to a questionnaire. (FHIR)
 */
export interface QuestionnaireResponseItem {
    /** A reference to the QuestionnaireItem that this QuestionnaireResponseItem responds to. */
    has_questionnaire_item: QuestionnaireItemId,
    /** The value captured for this questionnaire response item. */
    response_value: QuestionnaireResponseValue,
}


/**
 * Single-valued answer to the question. (FHIR)
 */
export interface QuestionnaireResponseValue {
    /** A general slot to hold a value. */
    value: string,
    /** Corresponding code for this value in an external terminology, if applicable, or as defined in the questionnaire itself.  For example, if the question is "What is your sex?" and the answer is "Female", the code might "1" for a custom-defined questionnaire, or "loinc:LA3-6" for a standard terminology. */
    code_concept?: string,
}


/**
 * Single-valued decimal answer to the question
 */
export interface QuestionnaireResponseValueDecimal extends QuestionnaireResponseValue {
}


/**
 * Single-valued boolean answer to the question
 */
export interface QuestionnaireResponseValueBoolean extends QuestionnaireResponseValue {
}


/**
 * Single-valued integer answer to the question
 */
export interface QuestionnaireResponseValueInteger extends QuestionnaireResponseValue {
}


/**
 * Single-valued TimePoint answer to the question
 */
export interface QuestionnaireResponseValueTimePoint extends QuestionnaireResponseValue {
}


/**
 * Single-valued string answer to the question
 */
export interface QuestionnaireResponseValueString extends QuestionnaireResponseValue {
}


/**
 * Conditions are records of a Person suggesting the presence of a disease or medical condition stated as a diagnosis, a sign or a symptom, which is either observed by a Provider or reported by the patient. Conditions are recorded in different sources and levels of standardization. 
 */
export interface Condition extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** A reference to the Visit that is associated with this record. */
    associated_visit?: VisitId,
    /** A reference to the Participant that is associated with this record. */
    associated_participant: ParticipantId,
    /** The coded value for the presence of a disease or medical condition stated as a diagnosis, a sign or a symptom, coded to the Human Phenotype Ontology or MONDO. */
    condition_concept: string,
    /** The Participant's age (expressed in days) when the condition was reported, not necessarily when it was first recorded. */
    age_at_condition_report?: number,
    /** The Participant's age (expressed in days) when the condition was first recorded. */
    age_at_condition_start?: number,
    /** The Participant's age (expressed in days) when the condition was recorded as having been resolved. */
    age_at_condition_end?: number,
    /** A value representing the provenance of the Condition record */
    condition_provenance: string,
    /** A value indicating whether the medical condition described in this record is present, absent, historically present, or unknown for this individual patient. */
    condition_status: string,
    /** A subjective assessment of the severity of the condition */
    condition_severity?: string,
    /** A value indicating the relationship between the Participant to which the Condition is attributed and the individual who had the reported Condition.  If the Condition is affecting the participant themselves, then 'Self' is the appropriate relationship.  If the Condition is affecting a family member (e.g. a parent of the Participant) then an appropriate relationship should be provided (e.g. 'Parent') */
    relationship_to_participant: string,
    /** Evidence supporting the assertion of the condition (e.g., an ImagingStudy, Procedure, Observation) */
    associated_evidence?: EntityId[],
    /** The anatomical site affected by the condition. */
    affected_body_site?: BodySiteId,
}


/**
 * Procedure contains records of activities or processes ordered by, or carried out by, a healthcare provider on the patient to have a diagnostic or therapeutic purpose. Procedures are present in various data sources in different forms with varying levels of standardization. [Derived from OMOP]
 */
export interface Procedure extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** A reference to the Visit that is associated with this record. */
    associated_visit?: VisitId,
    /** A reference to the Participant that is associated with this record. */
    associated_participant: ParticipantId,
    /** The coded value that describes the procedure, derived from OMOP codes. */
    procedure_concept: string,
    /** The Participant's age (expressed in days) when the procedure was performed. */
    age_at_procedure?: number,
    /** A value representing the provenance of the Procedure record */
    procedure_provenance: string,
    /** A value indicating whether the medical procedure described in this record is present, absent, or unknown for this individual patient. */
    procedure_status: string,
    /** The quantity of procedures ordered or administered. */
    quantity?: Quantity,
    /** The anatomical site affected by the procedure. */
    affected_body_site?: BodySiteId,
}


/**
 * An ImagingStudy is a set of images produced in a single study (one or more series of references images).  It may include images from different modalities (e.g. CT, MR, Ultrasound) and from different instances in time.  The ImagingStudy may be linked to other information such as the clinical context in which the images were acquired.
 */
export interface ImagingStudy extends Entity {
    /** A reference to the Visit that is associated with this record. */
    associated_visit?: VisitId,
    /** A reference to the Participant that is associated with this record. */
    associated_participant: ParticipantId,
    /** The Participant's age (expressed in days) when the ImagingStudy was performed. */
    age_at_imaging_study?: number,
    /** Number of Series in the Study. */
    number_of_series: number,
    /** Number of SOP Instances in Study. */
    number_of_instances: number,
    /** (0008, 1030) Study Description. The Digital Imaging and Communications in Medicine (DICOM) standard is the international standard to transmit, store, retrieve, print, process, and display medical imaging information. */
    study_description?: string,
    /** The modalities of the imaging study; derived from (0008, 0060) Modality. The Digital Imaging and Communications in Medicine (DICOM) standard is the international standard to transmit, store, retrieve, print, process, and display medical imaging information. */
    study_modality: string,
    /** (0020, 000d) Study Instance UID. The Digital Imaging and Communications in Medicine (DICOM) standard is the international standard to transmit, store, retrieve, print, process, and display medical imaging information. */
    study_uid: string,
    /** (0018, 0015) Body Part Examined. The Digital Imaging and Communications in Medicine (DICOM) standard is the international standard to transmit, store, retrieve, print, process, and display medical imaging information. */
    body_part_examined?: BodySiteId,
}


/**
 * Exposures are records of a Person suggesting exposure to a medication, device, environmental material.
 */
export interface Exposure extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** A reference to the Visit that is associated with this record. */
    associated_visit?: VisitId,
    /** A reference to the Participant that is associated with this record. */
    associated_participant: ParticipantId,
    /** The Participant's age (expressed in days) at the exposure start date. */
    age_at_exposure_start?: number,
    /** The Participant's age (expressed in days) at the exposure end date, if available. Otherwise equal to age_at_exposure_start. */
    age_at_exposure_end?: number,
    /** A value indicating whether the exposure described in this record is present, absent, historically present, or unknown for this individual patient. */
    exposure_status: string,
}


/**
 * DrugExposures are records of a Person suggesting exposure to a medication. The source could be prescription, dispensing, medication administration records (MARs), or patient medication list.
 */
export interface DrugExposure extends Exposure {
    /** The coded value for a drug. From RxNorm. The syntax for the enum may need work. */
    drug_concept: string,
    /** A value representing the provenance of the DrugExposure record. From OMOP Drug Types. */
    exposure_provenance: string,
    /** Intended refills at time of the prescription. */
    refills?: number,
    /** To find the dose form of a drug the RELATIONSHIP table can be used where the relationship_id is ‘Has dose form’. If liquid, quantity stands for the total amount dispensed or ordered of ingredient in the units given by the drug_strength table. If the unit from the source data does not align with the unit in the DRUG_STRENGTH table the quantity should be converted to the correct unit given in DRUG_STRENGTH. For clinical drugs with fixed dose forms (tablets etc.) the quantity is the number of units/tablets/capsules prescribed or dispensed (can be partial, but then only 1/2 or 1/3, not 0.01). Clinical drugs with divisible dose forms (injections) the quantity is the amount of ingredient the patient got. For example, if the injection is 2mg/mL but the patient got 80mL then quantity is reported as 160. Quantified clinical drugs with divisible dose forms (prefilled syringes), the quantity is the amount of ingredient similar to clinical drugs. Please see [how to calculate drug dose](https://ohdsi.github.io/CommonDataModel/drug_dose.html) for more information. */
    quantity?: number,
    /** The number of days of supply of the medication as recorded in the original prescription or dispensing record. Days supply can differ from actual drug duration (i.e. prescribed days supply vs actual exposure). */
    days_supply?: number,
    /** This is the verbatim instruction for the drug as written by the provider. */
    sig?: string,
    /** Route of drug administration. */
    route_concept?: string,
}


/**
 * DeviceExposures are records of a Person suggesting exposure to a foreign object. The source is typically physical objects used in procedures, measurements, or observations.
 */
export interface DeviceExposure extends Exposure {
    /** The coded value for a device. Primarily SNOMED. The syntax for the enum may need work. */
    device_concept: string,
    /** A value representing the provenance of the DeviceExposure record. From OMOP Device Types. */
    exposure_provenance: string,
    /** Amount of device used. If not present in source, default to 1. */
    quantity?: number,
}


/**
 * A structured object that describes a single data item about the physical dimensions of an entity (e.g. length width, area), as generated through a point-in-time observation or measurement.
 */
export interface DimensionalObservation extends Observation {
}


/**
 * A set of one or more discrete observations about the physical dimensions of an object (e.g. length, width, area).
 */
export interface DimensionalObservationSet extends ObservationSet {
}


/**
 * Abstract class for various kinds of files. Subclasses may be defined for specific file types.
 */
export interface File extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** A reference to the Participant that is associated with this record. */
    associated_participant: ParticipantId,
    /** The name (or part of a name) of a file (of any type). */
    file_name: string,
    /** The size of the data file (object) in bytes. */
    file_size?: number,
    /** A unique identifier or url for identifying or locating the file. */
    file_location: string[],
    /** The 128-bit hash value expressed as a 32 digit hexadecimal number used as a file's digital fingerprint. */
    md5sum?: string,
    /** The nature or genre of the resource. Recommended best practice is to use a controlled vocabulary such as the DCMI Type Vocabulary [DCMI-TYPE](https://www.dublincore.org/specifications/dublin-core/dcmi-terms/#section-7). To describe the file format, physical medium, or dimensions of the resource, use the Format element. */
    data_type?: string,
    /** A broad categorization of the contents of the data file. */
    data_category?: string,
    /** The file format, physical medium, or dimensions of the resource. Examples of dimensions include size and duration. Recommended best practice is to use a controlled vocabulary such as the list of Internet Media Types [MIME] (http://www.iana.org/assignments/media-types/). */
    format?: string,
    /** An account of the resource. Description may include but is not limited to an abstract, a table of contents, a graphical representation, or a free-text account of the resource. */
    description?: string,
    /** A File from which this File is derived.  A derivation is a transformation of an entity into another, an update of an entity resulting in a new one, or the construction of a new entity based on a pre-existing entity. */
    derived_from?: FileId[],
}


/**
 * A file that contains diagnostic imaging data, such as a DICOM file, or a JPEG or PNG image.
 */
export interface ImagingFile extends File {
    /** The modality of the imaging data contained in the file (e.g. CT, MRI, etc.) */
    imaging_modality: string,
    /** The anatomical site from which the imaging data was acquired (e.g. Chest, Abdomen, etc.) */
    anatomical_site?: BodySiteId,
    /** The Series Instance Number for the imaging data contained in the file, if applicable. */
    series_number: number,
    /** (0020, 000e) Series Instance UID. The Digital Imaging and Communications in Medicine (DICOM) standard is the international standard to transmit, store, retrieve, print, process, and display medical imaging information. */
    series_uid: string,
    /** (0008, 103e) Series Description. The Digital Imaging and Communications in Medicine (DICOM) standard is the international standard to transmit, store, retrieve, print, process, and display medical imaging information. */
    series_description?: string,
    /** The ImagingStudy with which this ImagingFile is associated. */
    related_imaging_study: ImagingStudyId,
    /** (0008, 0070) Manufacturer. The Digital Imaging and Communications in Medicine (DICOM) standard is the international standard to transmit, store, retrieve, print, process, and display medical imaging information. */
    manufacturer?: string,
    /** (0008, 1090) Manufacturer's Model Name. The Digital Imaging and Communications in Medicine (DICOM) standard is the international standard to transmit, store, retrieve, print, process, and display medical imaging information. */
    manufacturer_model?: string,
}


/**
 * A collection of information intented to be understood together as a whole, and codified in human-readable form.
 */
export interface Document extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** The high-level type of the document (e.g.  'publication', 'pathology report') */
    document_type?: string,
    /** A free text description or summary of the report. */
    description?: string,
    /** The entity that the report is primarily about */
    focus?: EntityId,
    /** A URL/web address where the document can be accessed. */
    url: string[],
}


/**
 * Any material taken as a sample from a biological entity (living or dead), or from a physical object or the environment. Specimens are usually collected as an example of their kind, often for use in some investigation.
 */
export interface Specimen extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** A free text field to capture additional information or explanation about the specimen. */
    description?: string,
    /** The high-level type of the specimen, based on its derivation provenance (i.e. how far removed it is from the original sample extracted from a source). */
    specimen_type?: string,
    /** For specimens of type 'analyte' (or an 'aliquot' derived from an analyte), this is the category of chemcial the analyte of interest represents (e.g. DNA, RNA) */
    analyte_type?: string,
    /** The general kind of material from which the specimen was derived. */
    source_material_type?: string,
    /** An existing specimen from which the specimen of interest was directly derived (i.e its immediate parent specimen). */
    parent_specimen?: Specimen[],
    /** A specific Subject from which the specimen was directly or indirectly derived. */
    source_participant?: ParticipantId,
    /** The activity through which a specimen was created, by removing material from an biological subject, or deriving material from an existing specimen. */
    creation_activity?: SpecimenCreationActivityId,
    /** An activity that modifies the physical structure, composition, or state of a specimen. */
    processing_activity?: SpecimenProcessingActivityId[],
    /** An activity that results in the storage or maintenance of a specimen in a particular location, container, or state. */
    storage_activity?: SpecimenStorageActivityId[],
    /** An activity through which the specimen is transported between locations. */
    transport_activity?: SpecimenTransportActivityId[],
    /** A physical container in which a specimen is presently held or attached -  as storage for future use,  a substrate for growth (e.g. a cell culture dish), or a vessel to enable analysis (e.g. a microscope slide or 96-well plate) */
    contained_in?: SpecimenContainerId,
    /** Observations about the current physical dimensions of an object (e.g. length, width, area). */
    dimensional_measures?: DimensionalObservationSetId,
    /** An observation about characteristics of a specimen that are indicative of its quality or suitability for use. */
    quality_measure?: SpecimenQualityObservationId[],
    /** An observation related to the present quantity of a specimen - e.g. its weight, volume, or analyte concentration. */
    quantity_measure?: SpecimenQuantityObservationId[],
    /** A term describing the type of cell or cellular material comprising a specimen. */
    cellular_composition_type?: string,
    /** A reference to an external document that is about or related to the specimen (e.g. a publication related to the study it is a part of, pathology report containing additional details about it, protocol describing how it was collected) */
    related_document?: DocumentId[],
    /** The location in a parent specimen from which a section/portion was excised (e.g. top, middle, bottom) */
    section_location?: string,
    /** A 'living' biologically active product that was derived from the specimen (e.g. a cell culture, tissue culture, or organoid) */
    derived_product?: BiologicProduct[],
}


/**
 * A vessel in which a specimen is held or to which it is attached - for storage or as a substrate for growth (e.g. a cell culture dish) or analysis (e.g. a microscope slide or 96-well plate)
 */
export interface SpecimenContainer extends Entity {
    /** The kind of the container. */
    container_type?: string,
    /** Informal number by which the container is referenced  or identified (e.g. a slide number, or a well number in a plate) */
    container_number?: string,
    /** A material substance added to the container (typically to support the primary contained object - e.g. culture media to support cell growth) */
    additive?: SubstanceId[],
    /** A larger container of which this container is a part (e.g. the complete 96-well plate of which a single well is a part) */
    parent_container?: SpecimenContainerId,
}


/**
 * The process of creating a specimen. This may occur through observing and/or collecting material from an biological source or natural setting, or through derivation from an existing specimen (e.g. via portioning or aliquoting).
 */
export interface SpecimenCreationActivity extends Entity {
    /** The high-level type of creation activity. */
    activity_type?: string,
    /** The date when the activity began (in this case, a specimen creation event). */
    date_started?: TimePoint,
    /** The date when the activity ended (in this case, a specimen creation event). */
    date_ended?: TimePoint,
    /** The organization or group that performed the activity. */
    performed_by?: OrganizationId,
    /** The type of method applied in collecting a sample from its original source. */
    collection_method_type?: string,
    /** The type of method applied to derive a new specimen from an existing one. */
    derivation_method_type?: string,
    /** A type of material or reagent used applied as input when creating a specimen. */
    additive?: SubstanceId[],
    /** The anatomic site from which a specimen was collected. */
    collection_site?: BodySiteId,
    /** The quantity of material in the specimen as originally collected from its original source material (prior to downstream portioning or processing) */
    quantity_collected?: Quantity,
    /** A numeric value that represents the sequential order of this creation activity relative to those producing other specimens from the same source material or parent specimen. */
    specimen_order?: number,
}


/**
 * A structured object that describes a characteristic of a specimen indicative of its quality or suitability for use, as generated through a point-in-time observation or measurement.
 */
export interface SpecimenQualityObservation extends Observation {
}


/**
 * A structured object that describes a single data item about the quantity of a Specimen, as generated through a point-in-time observation or measurement.
 */
export interface SpecimenQuantityObservation extends Observation {
}


/**
 * An activity that modifies the physical structure, composition, or state of a specimen. Unlike SpecimenCreation, SpecimenProcessing activities do not result in the generation of new entities - they take a single specimen as input, and output that same specimen.
 */
export interface SpecimenProcessingActivity extends Entity {
    /** The high-level type of processing activity */
    activity_type?: string,
    /** The date when the activity began (in this case, a specimen processing event). */
    date_started?: TimePoint,
    /** The date when the activity began (in this case, a specimen processing event). */
    date_ended?: TimePoint,
    /** The length of time over which the activity was performed. */
    duration?: Quantity[],
    /** A specific type of method or procedure performed to process the specimen */
    method_type?: string,
    /** A type of material or reagent used as input when processing the specimen */
    additive?: Substance[],
}


/**
 * An activity in which a specimen is stored or maintained in a particular location, container, or state. Unlike 'processing' activities, storage does not alter the \nintrinsic physical nature of a specimen.
 */
export interface SpecimenStorageActivity extends Entity {
    /** The date when the activity began (in this case, a storage event). */
    date_started?: TimePoint,
    /** The date when the activity ended (in this case, a storage event). */
    date_ended?: TimePoint,
    /** The length of time over which the activity was performed. */
    duration?: Quantity,
    /** A specific type of method or procedure performed to store the specimen */
    method_type?: string,
    /** A container in which the specimen is held or affixed during its storage. */
    container?: SpecimenContainer[],
}


/**
 * An activity through which a specimen is transported between locations or organizations.
 */
export interface SpecimenTransportActivity extends Entity {
    /** The date when the activity began (in this case, a transport event). */
    date_started?: TimePoint,
    /** The date when the activity ended (in this case, a transport event). */
    date_ended?: TimePoint,
    /** The length of time over which the activity was performed. */
    duration?: string[],
    /** An organization (facility, site, lab, etc) from which the specimen was transported as a result of the activity. */
    transport_origin?: OrganizationId,
    /** An organization (facility, site, lab, etc) to which the specimen is delivered as a result of the activity. */
    transport_destination?: OrganizationId,
}


/**
 * A living organism, or a metabolically active biological system such as a cell culture, tissue culture, or organoid that is maintained or propagated in vitro.
 */
export interface BiologicProduct extends Entity {
    /** A 'business' identifier or accession number for the entity, typically as provided by an external system or authority, that are globally unique and persist across implementing systems. Also, since these identifiers are created outside the information system through a specific business process, the Identifier type has additional attributes to capture this additional metadata so the actual identifier values are qualified by the context that created those values. This additional context allows "identifier" instances to be transmitted as business data across systems while still being able to trace them back to the system of origin. */
    identity?: string[],
    /** A free text field to capture additional info/explanation about the model system */
    description?: string,
    /** The high level type of model system (e.g. cell line, cell culture, tissue culture, organoid) */
    product_type?: string,
    /** When the specimen an actively growing model system, such as a cell or tissue culture, this property captures its passage number. */
    passage_number?: number[],
    /** When the specimen an actively growing model system, such as a cell or tissue culture, this property captures its rate of growth. */
    growth_rate?: string[],
}


/**
 * A type of material substance, or instance thereof, as used in a particular application. May include information about the role the substance played in a particular application.
 */
export interface Substance extends Entity {
    /** The specific type of the substance - at as granular a level as possible. May be a specific chemical compound, or the name of a formulation/preparation made up of many compounds. */
    substance_type?: string,
    /** A role played by the substance in a particular application (e.g. the role of a lysis buffer when applied in a specimen creation activity, or the role of fixative when applied in specimen processing) */
    role?: string[],
    /** The quantity of substance this instance stands for. */
    substance_quantity?: Quantity,
}


/**
 * A structured object to represent an amount of something (e.g., weight, mass, length, duration of time) - including a value and unit.
 */
export interface Quantity {
    /** A decimal amount, in the given units (if specified) */
    value_decimal?: string,
    /** An integer amount, in the given units (if specified) */
    value_integer?: number,
    /** A coded value representing a quantity (e.g. "Adjacent (< or = 2cm)") */
    value_concept?: string,
    /** A coded or free text (in the .text field) representation of the unit. */
    unit?: string,
    /** An operator to apply when interpreting the value of the quantity (e.g. ">", "<", ">=", "<=") */
    operator?: string,
}


/**
 * A site in the body of an organism, typically described in terms of an anatomical concept and optional qualifiers (e.g. left/right, upper/lower). But body sites as defined here may include non-canonical sites, such as an implanted medical device.
 */
export interface BodySite extends Entity {
    /** A term describing any site in the body. */
    site: string,
    /** A qualifier that further refines or specifies the location of the body site - e.g. to indicate laterality, upper v. lower, containment in some other anatomical structure (e.g. 'blood' contained in the 'hepatic vein') */
    qualifier?: string[],
}


/**
 * A structured object to hold related Observations in a set.
 */
export interface ObservationSet extends Entity {
    /** A set of one or more observations. */
    observations: Observation[],
    /** A reference to the Visit that is associated with this record. */
    associated_visit?: VisitId,
    /** A reference to the Participant that is associated with this record. */
    associated_participant?: ParticipantId,
    /** The general category of observation set described */
    category?: string,
    /** The entity or entities directly observed/measured in generating an observation result. */
    focus?: Entity[],
    /** The type of method used in generating the ObservationSet */
    method_type?: string[],
    /** The organization or group that performed the observation activity. */
    performed_by?: OrganizationId,
}


/**
 * A data structure with key (observation_type) and value (value) attributes that represents a single observation, such as the hematocrit component of a complete blood count panel.
 */
export interface Observation extends Entity {
    /** A reference to the Visit that is associated with this record. */
    associated_visit?: VisitId,
    /** A reference to the Participant that is associated with this record. */
    associated_participant: ParticipantId,
    /** The Participant's age (expressed in days) when the Observation was made. */
    age_at_observation?: number,
    /** The general category of observation described */
    category?: string,
    /** The type of Observation being represented (e.g. 'diastolic blood pressure') */
    observation_type: string,
    /** A type of method used in generating the Observation result. */
    method_type?: string,
    /** The entity or entities directly observed/measured in generating an observation result. */
    focus?: EntityId,
    /** The organization or group that performed the observation activity. */
    performed_by?: OrganizationId,
    /** A slot to hold a string value for an Observation. */
    value_string?: string,
    /** A slot to hold a boolean value for an Observation. */
    value_boolean?: boolean,
    /** A slot to hold a Quantity value for an Observation. */
    value_quantity?: Quantity,
    /** A slot to hold an enumerated value for an Observation. */
    value_enum?: string,
    /** The context within which an observation was made. */
    context?: Context[],
    /** A reference to the assay, file, or questionnaire response that was used in generating this observation. */
    associated_artifact?: EntityId,
}


/**
 * A structured object to hold related Observations in a set.
 */
export interface MeasurementObservationSet extends ObservationSet {
}


/**
 * A data structure with key (observation_type) and value (value) attributes that represents a single observation, such as the hematocrit component of a complete blood count panel.
 */
export interface MeasurementObservation extends Observation {
    /** If reference ranges for upper and lower limit of normal as provided (typically by a laboratory) these are stored in the range_high and range_low fields. This should be set to NULL if not provided. */
    range_low?: Quantity,
    /** If reference ranges for upper and lower limit of normal as provided (typically by a laboratory) these are stored in the range_high and range_low fields. This should be set to NULL if not provided. */
    range_high?: Quantity,
    /** The type of Observation being represented (e.g. 'diastolic blood pressure') */
    observation_type: string,
    /** The body site that is the focus of this observation, if applicable. */
    body_site?: BodySiteId,
    /** The position of the body that is the focus of this observation, if applicable. */
    body_position?: string,
    /** The type of personnel that performed the measurement activity (e.g., "physician", "nurse", "technician"). */
    measured_by?: string,
    /** A qualifier that further refines or specifies the measurement method (e.g. to indicate the measurement was an average, sum, best, worst, first, last). */
    qualifier?: string,
    /** The instrument(s) used to perform the measurement. */
    instrument?: string,
}


/**
 * A structured object to hold related Observations in a set.
 */
export interface SdohObservationSet extends ObservationSet {
}


/**
 * A data structure with key (observation_type) and value (value) attributes that represents a single observation, such as the hematocrit component of a complete blood count panel.
 */
export interface SdohObservation extends Observation {
    /** An optional attribute that captures the QuestionnaireItem to which this SdohObservation refers. */
    related_questionnaire_item?: QuestionnaireItemId,
}


/**
 * A class / complex datatype for handling both values and ordinality for causes of death.
 */
export interface CauseOfDeath {
    /** The value for the cause of death (e.g., myocardial infarction, chronic obstructive pulmonary disorder). */
    cause: string,
    /** The ordinality of a given cause of death record recorded in integers.  Primary cause of death should have order equal to 1 and additional causes should be recorded starting from 2 and iterating up from there. */
    order: number,
}


/**
 * A class for representing metadata about an assay performed on a specimen, including the method and instrument used.
 */
export interface Assay extends Entity {
    /** The type of assay performed (e.g. "immunohistochemistry", "RNA-seq", "mass spectrometry") */
    method: string,
    /** The instrument(s) used to perform the assay. */
    instrument?: string,
    /** The reagent(s) used to perform the assay. */
    reagent?: SubstanceId[],
    /** The lower limit of detection for the assay, if applicable. */
    lower_limit_of_detection?: Quantity,
    /** The upper limit of detection for the assay, if applicable. */
    upper_limit_of_detection?: Quantity,
}


/**
 * The context within which an observation was made.
 */
export interface Context {
    /** The activity that provides context to the observation (e.g. "fasting", "bronchodilator use") */
    activity: Activity,
    /** The timing of the observation relative to the observation (e.g., "before", "concurrent with") */
    relative_timing?: string,
}


/**
 * An activity that provides context to an observation.
 */
export interface Activity {
    /** The type of activity being recorded (e.g. "fasting", "bronchodilator use") */
    activity_type?: string,
    /** The quantity of time over which the activity occurred (e.g. "8 hours", "1 week") */
    time_duration?: Quantity,
}




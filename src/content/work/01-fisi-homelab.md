---
id: fisi-homelab
order: 1
category: systems
stack: Linux Server, Windows Server, Cisco IOS, VLAN 802.1Q, DNS / DHCP, Active Directory
status_en: In Progress · Active FiSi Drilling
status_de: In Arbeit · Aktives FiSi-Training
status_id: Berjalan · Latihan Aktif FiSi
badge_en: LAB BLUEPRINT · ACTIVE DRILLING PLAN
badge_de: LABOR-ENTWURF · AKTIVER TRAININGSPLAN
badge_id: CETAK BIRU LAB · RENCANA LATIHAN AKTIF
title_en: System Integration Homelab & Network Topologies
title_de: Systemintegrations-Homelab & Netzwerktopologien
title_id: Homelab System Integration & Topologi Jaringan
context_en: Self-directed FiSi & LKS ITNSA preparation · Virtualization & Networking
context_de: Eigenständige FiSi- & LKS-ITNSA-Vorbereitung · Virtualisierung & Netzwerk
context_id: Persiapan mandiri FiSi & LKS ITNSA · Virtualisasi & Jaringan
summary_en: Structured lab environment built to drill Fachinformatiker für Systemintegration workflows: segmented VLAN topologies, Linux and Windows Server services, Active Directory, DNS/DHCP, firewall policies, and reproducible documentation.
summary_de: Praxisnahe Laborumgebung zum gezielten Trainieren von FiSi-Aufgaben: VLAN-Segmentierung, Linux- und Windows-Server-Dienste, Active Directory, DNS/DHCP, Firewall-Regeln sowie nachvollziehbare Dokumentation.
summary_id: Lingkungan lab terstruktur untuk melatih skenario nyata Fachinformatiker für Systemintegration: segmentasi VLAN, layanan Linux dan Windows Server, Active Directory, DNS/DHCP, aturan firewall, dan dokumentasi teknis.
honestNote_en: Documentation and finished topology write-ups will be published here as each lab module is completed. No placeholder results are fabricated.
honestNote_de: Abgeschlossene Topologie-Dokumentationen werden fortlaufend ergänzt, sobald das jeweilige Modul geprüft ist.
honestNote_id: Dokumentasi dan catatan topologi akan ditambahkan di sini seiring setiap modul lab selesai diuji, tanpa mengarang studi kasus fiktif.
---

<!-- lang:en -->
## 01 / Target Segmented Lab Topology (IEEE 802.1Q)

This blueprint defines the segmented topology used for daily FiSi and LKS ITNSA practice, isolating management traffic, server infrastructure, and test client workstations across dedicated VLANs.

```mermaid
flowchart TD
  EDGE["Edge Router / Firewall (NAT & Inter-VLAN ACL)"]
  CORE["Cisco L2/L3 Trunk Switch (IEEE 802.1Q)"]
  V10["VLAN 10: Management (10.10.10.0/24)"]
  V20["VLAN 20: Linux & Windows Servers (10.10.20.0/24)"]
  V30["VLAN 30: Client Workstations (10.10.30.0/24)"]

  EDGE --> CORE
  CORE --> V10
  CORE --> V20
  CORE --> V30
```

## 02 / Planned VLAN & Subnet Allocation

| Segment | Planned CIDR | Default Gateway | Target Services |
| :--- | :--- | :--- | :--- |
| VLAN 10 (Mgmt) | `10.10.10.0/24` | `10.10.10.1` | SSH / console management and monitoring |
| VLAN 20 (Servers) | `10.10.20.0/24` | `10.10.20.1` | Windows Server AD DS, Linux DNS/DHCP, internal services |
| VLAN 30 (Clients) | `10.10.30.0/24` | `10.10.30.1` | Domain-joined test clients receiving DHCP leases |

## 03 / Reference Trunk Configuration Pattern (Cisco IOS)

```text
interface GigabitEthernet0/1
 description TRUNK-TO-EDGE-ROUTER
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
 no shutdown
```

## 04 / Drilling Modules & Verification Scope

- **Module 01 (Active Drilling):** Cisco switching, 802.1Q trunking, router-on-a-stick / SVI inter-VLAN routing, and ACL isolation between segments.
- **Module 02 (Active Drilling):** Linux Server authoritative internal DNS, DHCP scopes, SSH key hardening, and connectivity diagnostics.
- **Module 03 (Planned Write-up):** Windows Server Active Directory Domain Services, organizational units, base GPO policies, and client domain join verification.

> Transparency note: This document is an active lab blueprint for FiSi and LKS ITNSA drilling. Final packet captures and production-style configuration logs are attached only after each module is fully tested.

<!-- lang:de -->
## 01 / Geplante segmentierte Labortopologie (IEEE 802.1Q)

Dieser Entwurf beschreibt die segmentierte Topologie für das tägliche FiSi- und LKS-ITNSA-Training zur sauberen Trennung von Management, Server-Infrastruktur und Test-Clients über eigene VLANs.

```mermaid
flowchart TD
  EDGE["Edge-Router / Firewall (NAT & Inter-VLAN-Regeln)"]
  CORE["Cisco L2/L3 Trunk-Switch (IEEE 802.1Q)"]
  V10["VLAN 10: Management (10.10.10.0/24)"]
  V20["VLAN 20: Linux- & Windows-Server (10.10.20.0/24)"]
  V30["VLAN 30: Client-Arbeitsplätze (10.10.30.0/24)"]

  EDGE --> CORE
  CORE --> V10
  CORE --> V20
  CORE --> V30
```

## 02 / Geplanter VLAN- & Subnetz-Adressplan

| Segment | Geplantes Subnetz | Standard-Gateway | Zieldienste |
| :--- | :--- | :--- | :--- |
| VLAN 10 (Mgmt) | `10.10.10.0/24` | `10.10.10.1` | SSH- / Konsolenverwaltung und Diagnosezugriff |
| VLAN 20 (Server) | `10.10.20.0/24` | `10.10.20.1` | Windows Server AD DS, Linux DNS/DHCP, interne Dienste |
| VLAN 30 (Clients) | `10.10.30.0/24` | `10.10.30.1` | Domänengebundene Test-Clients mit DHCP-Zuweisung |

## 03 / Referenzmuster für Trunk-Konfiguration (Cisco IOS)

```text
interface GigabitEthernet0/1
 description TRUNK-TO-EDGE-ROUTER
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
 no shutdown
```

## 04 / Trainingsmodule & Prüfumfang

- **Modul 01 (Im Training):** Cisco Switching, 802.1Q-Trunks, Router-on-a-Stick / SVI-Routing und Segmentabsicherung per ACL.
- **Modul 02 (Im Training):** Linux-Server internes DNS, DHCP-Bereiche, SSH-Absicherung und systematische Verbindungsprüfung.
- **Modul 03 (Dokumentation geplant):** Windows Server Active Directory, Organisationseinheiten, Basis-GPOs und Client-Anbindung.

> Transparenzhinweis: Dieser Entwurf zeigt den realen Aufbau meines aktuellen FiSi- und LKS-Übungslabors. Prüf- und Konfigurationsprotokolle werden erst nach vollständigem Test ergänzt.

<!-- lang:id -->
## 01 / Rancangan Topologi Lab Tersegmentasi (IEEE 802.1Q)

Cetak biru ini menjelaskan arsitektur topologi tersegmentasi untuk latihan rutin FiSi dan LKS ITNSA, memisahkan trafik manajemen, server inti, dan workstation uji ke dalam VLAN tersendiri.

```mermaid
flowchart TD
  EDGE["Edge Router / Firewall (NAT & Inter-VLAN ACL)"]
  CORE["Cisco L2/L3 Trunk Switch (IEEE 802.1Q)"]
  V10["VLAN 10: Management (10.10.10.0/24)"]
  V20["VLAN 20: Linux & Windows Server (10.10.20.0/24)"]
  V30["VLAN 30: Client Workstations (10.10.30.0/24)"]

  EDGE --> CORE
  CORE --> V10
  CORE --> V20
  CORE --> V30
```

## 02 / Rencana Alokasi VLAN & Subnet

| Segmen | CIDR Rencana | Gateway | Target Layanan |
| :--- | :--- | :--- | :--- |
| VLAN 10 (Mgmt) | `10.10.10.0/24` | `10.10.10.1` | Akses SSH / konsol manajemen dan pemantauan |
| VLAN 20 (Server) | `10.10.20.0/24` | `10.10.20.1` | Windows Server AD DS, Linux DNS/DHCP, layanan internal |
| VLAN 30 (Client) | `10.10.30.0/24` | `10.10.30.1` | Klien uji tergabung domain dengan alokasi DHCP |

## 03 / Pola Konfigurasi Trunk Referensi (Cisco IOS)

```text
interface GigabitEthernet0/1
 description TRUNK-TO-EDGE-ROUTER
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
 no shutdown
```

## 04 / Modul Latihan & Cakupan Verifikasi

- **Modul 01 (Latihan Aktif):** Cisco switching, trunking 802.1Q, inter-VLAN routing, serta pembatasan akses antar-segmen dengan ACL.
- **Modul 02 (Latihan Aktif):** Layanan DNS internal otoritatif Linux Server, cakupan DHCP, pengamanan SSH, dan diagnostik konektivitas.
- **Modul 03 (Rencana Dokumentasi):** Windows Server Active Directory Domain Services, struktur OU, dasar GPO, dan verifikasi join domain klien.

> Catatan keterbukaan: Dokumen ini adalah cetak biru aktif untuk latihan FiSi dan LKS ITNSA. Catatan konfigurasi final dan bukti pengujian hanya ditambahkan setelah tiap modul selesai diverifikasi.

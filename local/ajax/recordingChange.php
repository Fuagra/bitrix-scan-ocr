<?require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php"); ?>
<?
CModule::IncludeModule('iblock');
global $USER;
if (!$USER->IsAuthorized()) {
    echo "Error: Unauthorized";
    require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");
    die();
}
$id = (int)$_POST['id'];
if($id > 0){
	$record = array();
	$new_record = array();
	$key_record = 0;
	$dbRecords = CIBlockElement::GetProperty(5, $id, array("sort" => "asc"), Array("CODE"=>"RECORD"));
	while($ob = $dbRecords->GetNext()){
		if(is_array($ob['VALUE']) && !empty($ob['VALUE'])){
			$record[] = array("VALUE" => $ob['VALUE'], "DESCRIPTION" => "");
			$key_record++;
		}
	}
	foreach($_POST as $prop => $prop_val) {
		if($prop == "id" || $prop == "submit"){
			continue;
		} else {
			$new_record[$prop] = $prop_val;
		}
	}
	if(is_array($new_record) && !empty($new_record)){
		$record[$key_record] = array("VALUE" => $new_record, "DESCRIPTION" => "");
		CIBlockElement::SetPropertyValuesEx($id, 5, array("RECORD" => $record));
		echo "Success";
	} else {
		echo "Error ".$prop;
	}
} else {
	echo "Error";
}
?>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");?>
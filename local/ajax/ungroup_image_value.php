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
$nGroup = (string)$_POST['name'];
if ($id <= 0 || $nGroup === '') {
    echo "Error: Invalid request";
    require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");
    die();
}

$formImage = CIBlockElement::GetList (
	Array("ID" => "ASC"),
	Array("IBLOCK_ID" => 5, "ID" => $id),
	false,
	false,
	Array(
		'ID', 
		'NAME',
		'PREVIEW_TEXT',
		'DETAIL_TEXT',
	)
);
if(!empty($nGroup)) {
	while($arFields = $formImage->GetNext()){
		$arForm = $arFields["DETAIL_TEXT"];
		$defaultForm = $arFields["PREVIEW_TEXT"];
		$arForm = json_decode($arForm, true) ?? [];
		$defaultForm = json_decode($defaultForm, true) ?? [];
		foreach($arForm as $k => $form){
			if($form["name"] == $nGroup){
				$arGroup = $form;
				unset($arForm[$k]);
				foreach($arGroup['id'] as $n){
					if(!array_key_exists($n, $arForm)) {
						$arForm[$n] = $defaultForm[$n];
					} else {
						$arForm[] = $defaultForm[$n];
					}
				}
			}
		}
		ksort($arForm);
		$arForm = json_encode($arForm);
	}
	
	$el = new CIBlockElement;
	
	$arLoadProductArray = array(
		"DETAIL_TEXT_TYPE" =>"html",
		"DETAIL_TEXT" => $arForm,
	);
	// с помощью Add обновляем элемент
	if ($newElement = $el->Update($id, $arLoadProductArray)) {
		echo "Группа " . $nGroup . " разгруппирована";
	} else {
		echo "Error: " . $el->LAST_ERROR;
	}
} else {
	echo "Error: Group does not exist";
}?>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");?>